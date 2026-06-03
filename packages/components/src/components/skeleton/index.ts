import Skeleton from './QSkeleton.vue'

export type SkeletonVariant = 'text' | 'rect' | 'circle' | 'image'

export interface SkeletonProps {
  loading?: boolean
  animated?: boolean
  variant?: SkeletonVariant
  rows?: number
  width?: string | number
  height?: string | number
  tag?: string
}

export { Skeleton }
export default Skeleton
