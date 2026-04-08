// import { env } from '../env.ts'
import app from './server.ts'

app.listen(3000, () => {
  console.log('server running on port: 3000')
  // console.log(`Server running on port ${env.PORT}`)
  // console.log(`Environment: ${env.APP_STAGE}`)
})