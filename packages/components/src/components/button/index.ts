import type { Component } from 'vue'
import Button from './Button.vue'

export type ButtonType = 'primary' | 'success' | 'warning' | 'danger' | 'info' | 'default'
export type ButtonSize = 'large' | 'default' | 'small'
export type ButtonNativeType = 'button' | 'submit' | 'reset'

export interface ButtonProps {
  type?: ButtonType
  size?: ButtonSize
  nativeType?: ButtonNativeType
  disabled?: boolean
  loading?: boolean
  round?: boolean
  circle?: boolean
  plain?: boolean
  text?: boolean
  icon?: Component
}

export interface ButtonEmits {
  (e: 'click', event: MouseEvent): void
}

export { Button }
export default Button
