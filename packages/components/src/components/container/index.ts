import Container from './Container.vue'
import Header from './Header.vue'
import Aside from './Aside.vue'
import Main from './Main.vue'
import Footer from './Footer.vue'

export interface ContainerProps {
  direction?: 'horizontal' | 'vertical'
  tag?: string
}

export interface HeaderProps {
  height?: string
  tag?: string
}

export interface AsideProps {
  width?: string
  tag?: string
}

export interface MainProps {
  tag?: string
}

export interface FooterProps {
  height?: string
  tag?: string
}

export type ContainerDirection = 'horizontal' | 'vertical'

export { Container, Header, Aside, Main, Footer }
export default Container
