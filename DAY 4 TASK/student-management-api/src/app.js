import cors from 'cors'
import express from 'express'
import helmet from 'helmet'

const frontendOrigin = process.env.FRONTEND_ORIGIN || 'http://localhost:5173'

function validateStudent(body) {
  const student = {
    name: typeof body?.name === 'string' ? body.name.trim() : '',
    email: typeof body?.email === 'string' ? body.email.trim() : '',
    course: typeof body?.course === 'string' ? body.course.trim() : '',
  }
  const errors = []

  if (!student.name || student.name.length > 100) {
    errors.push('Name is required and must be 100 characters or fewer.')
  }
  if (
    !student.email ||
    student.email.length > 254 ||
    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(student.email)
  ) {
    errors.push('A valid email address is required.')
  }
  if (!student.course || student.course.length > 100) {
    errors.push('Course is required and must be 100 characters or fewer.')
  }

  return { student, errors }
}

export function createApp() {
  const app = express()
  const students = []
  let nextId = 1

  app.use(helmet())
  app.use(cors({ origin: frontendOrigin }))
  app.use(express.json())

  function findStudent(req, res, next) {
    const id = Number(req.params.id)
    if (!Number.isSafeInteger(id) || id < 1) {
      return res.status(400).json({ error: 'Student ID must be a positive integer.' })
    }

    const student = students.find((item) => item.id === id)
    if (!student) {
      return res.status(404).json({ error: 'Student not found.' })
    }

    req.student = student
    next()
  }

  app.post('/api/students', (req, res) => {
    const { student, errors } = validateStudent(req.body)
    if (errors.length) {
      return res.status(400).json({ error: 'Invalid student data.', details: errors })
    }

    const newStudent = { id: nextId++, ...student }
    students.push(newStudent)
    return res.status(201).location(`/api/students/${newStudent.id}`).json(newStudent)
  })

  app.get('/api/students', (_req, res) => {
    res.json(students)
  })

  app.get('/api/students/:id', findStudent, (req, res) => {
    res.json(req.student)
  })

  app.put('/api/students/:id', findStudent, (req, res) => {
    const { student, errors } = validateStudent(req.body)
    if (errors.length) {
      return res.status(400).json({ error: 'Invalid student data.', details: errors })
    }

    Object.assign(req.student, student)
    return res.json(req.student)
  })

  app.delete('/api/students/:id', findStudent, (req, res) => {
    const studentIndex = students.findIndex((item) => item.id === req.student.id)
    students.splice(studentIndex, 1)
    res.status(204).end()
  })

  app.use((_req, res) => {
    res.status(404).json({ error: 'Route not found.' })
  })

  app.use((err, _req, res, _next) => {
    if (err.type === 'entity.parse.failed') {
      return res.status(400).json({ error: 'Request body must contain valid JSON.' })
    }
    console.error(err)
    return res.status(500).json({ error: 'Internal server error.' })
  })

  return app
}
