import Vue from 'vue'
import Vuex from 'vuex'
import user from './modules/user'


Vue.use(Vuex)

// 模块化开发
const store = new Vuex.Store({
  modules: {
    user,
  }
})

export default store
