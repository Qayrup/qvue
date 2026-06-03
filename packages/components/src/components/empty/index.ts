import Empty from './QEmpty.vue'

export type EmptyImage = 'empty' | 'error' | 'network' | 'search'

export interface EmptyProps {
  image?: EmptyImage | string
  description?: string
  imageSize?: number
}

export { Empty }
export default Empty
