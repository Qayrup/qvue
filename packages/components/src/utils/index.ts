export const withInstall = <T>(component: T, name: string) => {
  ;(component as any).install = (app: any) => {
    app.component(name, component)
  }
  return component
}
