import Result from './QResult.vue'

export type ResultStatus = 'success' | 'info' | 'warning' | 'error' | '404' | '403' | '500'

export interface ResultProps {
  status?: ResultStatus
  title?: string
  subtitle?: string
}

export { Result }
export default Result
