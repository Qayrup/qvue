import Col from './QCol.vue'

export interface ColResponsiveProps {
  span?: number
  offset?: number
  push?: number
  pull?: number
}

export type ColResponsiveValue = number | ColResponsiveProps

export interface ColProps {
  span?: number
  offset?: number
  push?: number
  pull?: number
  xs?: ColResponsiveValue
  sm?: ColResponsiveValue
  md?: ColResponsiveValue
  lg?: ColResponsiveValue
  xl?: ColResponsiveValue
  xxl?: ColResponsiveValue
  tag?: string
}

export { Col }
export default Col
