import { h } from 'vue'
import DefaultTheme from 'vitepress/theme'
import Comment from './Comment.vue'
import AlgoPlayer from './components/AlgoPlayer.vue'
import ArrayStage from './components/ArrayStage.vue'
import ListStage from './components/ListStage.vue'
import TreeStage from './components/TreeStage.vue'
import TableStage from './components/TableStage.vue'
import StackStage from './components/StackStage.vue'
import Buddy from './components/Buddy.vue'
import ComicStrip from './components/ComicStrip.vue'
import ComicPanel from './components/ComicPanel.vue'
import { inject } from '@vercel/analytics'

export default {
  extends: DefaultTheme,
  // 使用注入插槽的包装组件覆盖 Layout
  Layout() {
    return h(DefaultTheme.Layout, null, {
      'doc-after': () => h(Comment)
    })
  },
  // 全局注册讲解组件，Markdown 里可以直接使用
  enhanceApp({ app }) {
    app.component('AlgoPlayer', AlgoPlayer)
    app.component('ArrayStage', ArrayStage)
    app.component('ListStage', ListStage)
    app.component('TreeStage', TreeStage)
    app.component('StackStage', StackStage)
    app.component('TableStage', TableStage)
    app.component('Buddy', Buddy)
    app.component('ComicStrip', ComicStrip)
    app.component('ComicPanel', ComicPanel)
    // Initialize Vercel Analytics
    inject()
  }
}
