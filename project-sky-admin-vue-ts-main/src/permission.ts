// 在文件开头添加 NProgress 的导入
import router from './router'
import store from './store'
import NProgress from 'nprogress'  // 添加这一行！
import 'nprogress/nprogress.css'
import { Message } from 'element-ui'
import { UserModule } from '@/store/modules/user'
import Cookies from 'js-cookie'
type Route = any

NProgress.configure({ 'showSpinner': false })

router.beforeEach(async (to: Route, _: Route, next: any) => {
  NProgress.start()
  if (Cookies.get('token')) {
    next()
  } else {
    if (!to.meta.notNeedAuth) {
      next('/login')
    } else {
      next()
    }
  }
})

router.afterEach((to: Route) => {
  NProgress.done()
  document.title = to.meta.title
})
