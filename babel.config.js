module.exports = {
  presets: [
    '@vue/cli-plugin-babel/preset'
  ],
  // element-ui
  "plugins": [
    [
      "component",
      {
        "libraryName": "element-ui",
        "styleLibraryName": "theme-chalk"
      }
    ],
    //语言包
    [
      'prismjs',
      {
        languages: ['json','java','c','python','javascript','markdown','css','xml','yml','yaml','bash','sql','typescript'],
        theme: 'okaidia'
      },
    ],
  ]
}
