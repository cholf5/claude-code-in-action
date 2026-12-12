(() => {
  const lessons = [
    { file: '01-introduction.html', title: '引言' },
    { file: '02-what-is-a-coding-assistant.html', title: '什么是编码助手？' },
    { file: '03-claude-code-in-action.html', title: 'Claude Code 实战' },
    { file: '04-claude-code-setup.html', title: 'Claude Code 安装与配置' },
    { file: '05-project-setup.html', title: '项目准备' },
    { file: '06-adding-context.html', title: '添加上下文' },
    { file: '07-making-changes.html', title: '进行修改' },
    { file: '08-course-satisfaction-survey.html', title: '课程满意度调查' },
    { file: '09-controlling-context.html', title: '控制上下文' },
    { file: '10-custom-commands.html', title: '自定义命令' },
    { file: '11-mcp-servers-with-claude-code.html', title: 'Claude Code 的 MCP 服务器' },
    { file: '12-github-integration.html', title: 'GitHub 集成' },
    { file: '13-introducing-hooks.html', title: '认识 Hooks' },
    { file: '14-defining-hooks.html', title: '定义 Hooks' },
    { file: '15-implementing-a-hook.html', title: '实现一个 Hook' },
    { file: '16-gotchas-around-hooks.html', title: 'Hooks 常见坑点' },
    { file: '17-useful-hooks.html', title: '实用的 Hooks' },
    { file: '18-another-useful-hook.html', title: '另一个实用 Hook' },
    { file: '19-the-claude-code-sdk.html', title: 'Claude Code SDK' },
    { file: '20-quiz-on-claude-code.html', title: 'Claude Code 测验' },
    { file: '21-summary-and-next-steps.html', title: '总结与下一步' },
  ];

  const page = document.documentElement.dataset.page;

  window.CC_NAV = {
    index: { file: 'index.html', title: '课程目录' },
    lessons,

    /** 根据当前页面所在目录，把文件名解析成可用的相对链接。 */
    hrefFor(file) {
      if (file === 'index.html') {
        return page === 'index' ? 'index.html' : '../index.html';
      }
      return page === 'index' ? `lessons/${file}` : file;
    },
  };
})();
