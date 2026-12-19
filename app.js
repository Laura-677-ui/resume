(() => {
  'use strict';

  const STORAGE_KEY = 'gaoxinyu-resume-v1';
  const THEME_KEY = 'gaoxinyu-resume-theme';
  const gradients = [
    'linear-gradient(135deg,#6157f5,#a39cff)',
    'linear-gradient(135deg,#0f766e,#5eead4)',
    'linear-gradient(135deg,#be123c,#fb7185)',
    'linear-gradient(135deg,#1d4ed8,#60a5fa)',
    'linear-gradient(135deg,#9a3412,#fbbf24)',
    'linear-gradient(135deg,#6d28d9,#c084fc)'
  ];

  const defaultData = {
    profile: {
      name: '高心语',
      role: '云计算 / 运维开发',
      status: '寻找云平台运维 / 运维开发实习机会',
      summary: '云计算专业学生，拥有 Linux、OpenStack、Docker、Kubernetes、MySQL 与 Python 自动化实践经验。喜欢把复杂问题拆成可执行步骤，并用项目验证自己的理解。',
      about: '我就读于云计算相关专业，学习路线从 Linux、网络与 OpenStack 私有云出发，逐步延伸到 Docker、Kubernetes、MySQL 高可用和 Python 自动化。相比停留在“部署成功”，我更关注如何让系统稳定运行、方便维护，并能解决真实问题。近期也开始使用 Spring Boot 与 MySQL 开发完整业务系统，将运维思维与后端开发结合起来。',
      quote: '先把问题拆清楚，再把方案跑起来，最后用数据验证结果。',
      location: '河北廊坊 · 可接受北京',
      phone: '16630688580',
      email: '2149730482@qq.com',
      availability: '可全职实习，持续 4 个月以上',
      tags: ['Linux', 'OpenStack', 'Kubernetes', 'Spring Boot', 'MySQL']
    },
    stats: [
      { value: '6+', label: '技术项目与实践' },
      { value: '3', label: '重点综合项目' },
      { value: '2', label: '云计算相关认证 / 奖项' },
      { value: '2026', label: '持续学习与交付' }
    ],
    skills: [
      { title: '云计算与容器', icon: '☁', items: ['OpenStack', 'Docker', 'Kubernetes', 'Ceph', 'Ansible', 'KVM'] },
      { title: 'Linux 与网络', icon: '⌘', items: ['Linux 运维', 'Shell', 'H3C', 'VLAN', '路由与 ACL', 'Xshell'] },
      { title: '数据库与缓存', icon: '▤', items: ['MySQL', '主从复制', 'Galera', 'Redis', '哨兵模式', '备份恢复'] },
      { title: '后端开发', icon: '</>', items: ['Spring Boot', 'Spring MVC', 'MyBatis-Plus', 'Thymeleaf', 'Maven', 'Git'] },
      { title: 'Python 与自动化', icon: 'Py', items: ['Python', 'Requests', '数据处理', '自动化脚本', 'JSON', 'Tkinter'] },
      { title: '协作与工具', icon: '✓', items: ['Git', 'GitHub', 'Navicat', 'IDEA', 'PyCharm', 'ChatGPT / Copilot'] }
    ],
    projects: [
      {
        title: '基于 Spring Boot 的家电维修工单管理系统',
        category: '后端开发',
        date: '2026.12',
        description: '面向家电维修寄修业务的企业级工单系统，覆盖工单、客户、维修人员、站点和权限管理，支持状态流转与操作日志。',
        bullets: ['使用 Spring Boot、MyBatis-Plus、Thymeleaf 与 Spring Security 实现完整 Web 应用。', '设计工单主表与日志表，通过事务保证状态更新和日志写入的一致性。', '实现管理员、调度、维修员、财务四类角色权限，以及分页、模糊查询和逻辑删除。'],
        tags: ['Spring Boot', 'MySQL', 'MyBatis-Plus', 'Spring Security', 'Thymeleaf'],
        github: '', demo: '', cover: '', symbol: '↗', media: []
      },
      {
        title: '基于 Python 的家庭药箱管理系统',
        category: '软件开发',
        date: '2026.11',
        description: '使用 Python 开发的药品信息与家庭药箱管理工具，支持药品录入、有效期管理、临期提醒和数据持久化。',
        bullets: ['采集药房网公开药品基础信息，整理药品名称、规格、剂型与生产企业等字段。', '实现家庭药箱增删改查、有效期计算、临期提醒与数据导出。', '通过 JSON 或数据库保存数据，探索桌面工具与 Web 系统之间的业务迁移。'],
        tags: ['Python', 'Requests', 'JSON', 'Tkinter', '数据持久化'],
        github: '', demo: '', cover: '', symbol: 'Py', media: []
      },
      {
        title: 'CT 影像病情描述智能分类器',
        category: 'AI 应用',
        date: '2026.10',
        description: '输入病情或 CT 影像描述，输出良性与恶性风险概率，并展示模型识别到的关键特征，提供交互式分类体验。',
        bullets: ['实现文本输入、清空、样例填充与分类结果展示。', '通过概率条呈现两类风险结果，并提取“边界欠清”等关键特征。', '完成单页交互界面，支持后续扩展更多病情类型。'],
        tags: ['HTML', 'CSS', 'JavaScript', '机器学习', '交互设计'],
        github: 'https://laura-677-ui.github.io/ct-classifier/', demo: 'https://laura-677-ui.github.io/ct-classifier/', cover: 'assets/ct-classifier.png', symbol: 'AI',
        media: [{ type: 'image', url: 'assets/ct-classifier.png', label: '分类器界面截图' }]
      },
      {
        title: 'OpenStack + Kubernetes 混合云集群运维',
        category: '云计算',
        date: '2024.01 - 2025.01',
        description: '基于 Linux 完成 OpenStack 私有云与 K8s 集群部署，结合 Docker、Ceph 与 Ansible 实现资源编排和自动化配置。',
        bullets: ['参与 OpenStack 私有云从 0 到 1 的部署，理解计算、网络、存储与认证服务的协作。', '使用 Docker 与 Kubernetes 完成容器化部署和资源调度。', '编写 Python 脚本完成巡检、备份、日志清理与健康检查。'],
        tags: ['OpenStack', 'Kubernetes', 'Docker', 'Ansible', 'Ceph'],
        github: '', demo: '', cover: '', symbol: '⎈', media: []
      },
      {
        title: 'MySQL / Redis 高可用架构搭建',
        category: '数据库',
        date: '2024.09 - 2025.01',
        description: '搭建 MySQL 主从与 Galera 集群、Redis 哨兵架构，并结合 Python 脚本实现自动化巡检与备份。',
        bullets: ['完成 MySQL 主从复制、Galera 集群与 Redis 哨兵模式配置。', '通过自动化脚本将每日集群巡检时间从约 40 分钟压缩到 5 分钟。', '实践数据备份、故障切换与高可用场景下的排错方法。'],
        tags: ['MySQL', 'Redis', 'Galera', 'Python', '高可用'],
        github: '', demo: '', cover: '', symbol: '▤', media: []
      },
      {
        title: 'H3C 企业级网络规划与运维',
        category: '网络',
        date: '2023.09 - 2023.12',
        description: '完成交换机 VLAN、动态路由与 ACL 策略配置，使用 H3C-CAS 平台进行设备统一管理和故障排查。',
        bullets: ['规划局域网拓扑，配置 VLAN、静态 / 动态路由和 ACL 包过滤。', '使用 H3C-CAS 管理网络设备，定位连通性故障。', '形成网络规划、配置验证与故障响应的完整实践流程。'],
        tags: ['H3C', 'VLAN', 'ACL', '路由', '网络排错'],
        github: '', demo: '', cover: '', symbol: '⌁', media: []
      }
    ],
    experience: [
      { title: '运维支持助理（实习）', org: '大连奥品传媒有限公司', date: '2025.07 - 2026.02', bullets: ['协助内部服务器日常维护与监控，参与数据备份与恢复流程。', '配合完成 Linux 系统配置、网络连通性测试与基础故障排查。', '参与内部工具平台部署与迭代，积累系统运维和协同交付经验。'] },
      { title: '河北省云计算职业技能大赛', org: '省赛三等奖 · OpenStack 平台部署运维', date: '竞赛经历', bullets: ['参与云计算平台部署与运维实战，强化 OpenStack、容器化与集群管理能力。', '与团队协作完成云环境搭建、调优和问题排查。'] },
      { title: '计算机外部设备装配调试员（高级）', org: '实训楼 · 硬件与系统集成实践', date: '培训经历', bullets: ['主导计算机外部设备装配与调试，建立标准化作业流程。', '获得高级证书，具备硬件排障与系统集成实操能力。'] }
    ],
    education: [
      { school: '燕京理工学院', major: '计算机科学与技术（本科）', date: '2026.09 - 2028.09' },
      { school: '廊坊职业技术学院', major: '云计算技术与应用（专科）', date: '2023.09 - 2026.06' }
    ],
    honors: [
      { title: '华为 HCIA 认证', detail: '云计算方向' },
      { title: '河北省云计算职业技能大赛', detail: '省赛三等奖' },
      { title: '计算机外部设备装配调试员', detail: '高级证书' },
      { title: '普通话水平测试', detail: '二级甲等' },
      { title: '校内奖学金', detail: '连续多次获得，专业成绩优异' }
    ],
    links: [
      { label: 'GitHub · CT 分类器', url: 'https://laura-677-ui.github.io/ct-classifier/', type: 'link', note: '源码与在线演示' },
      { label: '邮箱', url: 'mailto:2149730482@qq.com', type: 'link', note: '2149730482@qq.com' },
      { label: '电话', url: 'tel:16630688580', type: 'link', note: '16630688580' }
    ]
  };

  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];
  const clone = (value) => JSON.parse(JSON.stringify(value));
  const escapeHtml = (value = '') => String(value).replace(/[&<>'"]/g, (char) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', "'": '&#39;', '"': '&quot;' }[char]));
  const splitLines = (value = '') => String(value).split('\n').map((item) => item.trim()).filter(Boolean);
  const safeUrl = (value = '') => /^(https?:\/\/|mailto:|tel:|assets\/)/i.test(value.trim()) ? value.trim() : '';
  const external = (url = '') => /^https?:\/\//i.test(url);

  let data = loadData();
  let activeTab = 'profile';
  let activeFilter = '全部';
  let saveTimer;

  function loadData() {
    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
      if (saved && saved.profile && Array.isArray(saved.projects) && Array.isArray(saved.skills)) {
        return { ...clone(defaultData), ...saved };
      }
    } catch (error) {
      console.warn('简历数据读取失败，已使用默认内容。', error);
    }
    return clone(defaultData);
  }

  function persist() {
    clearTimeout(saveTimer);
    saveTimer = setTimeout(() => {
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
        showToast('已自动保存到当前浏览器');
      } catch (error) {
        showToast('保存失败，请导出 JSON 备份');
      }
    }, 250);
  }

  function showToast(message) {
    const toast = $('#toast');
    toast.textContent = message;
    toast.hidden = false;
    clearTimeout(showToast.timer);
    showToast.timer = setTimeout(() => { toast.hidden = true; }, 2200);
  }

  function renderPage() {
    renderHeader();
    renderStats();
    renderAbout();
    renderSkills();
    renderProjects();
    renderMedia();
    renderExperience();
    renderContact();
  }

  function renderHeader() {
    document.title = `${data.profile.name} · 个人简历`;
    $('#heroStatus').textContent = data.profile.status;
    $('#heroSummary').textContent = data.profile.summary;
    $('#profileRole').textContent = data.profile.role;
    $('.profile-card h2').textContent = data.profile.name;
    $('.brand-text').innerHTML = `${escapeHtml(data.profile.name)}<span>PORTFOLIO</span>`;
    $('#profileTags').innerHTML = (data.profile.tags || []).map((tag) => `<span>${escapeHtml(tag)}</span>`).join('');
    $('#heroMeta').innerHTML = [
      `<span>⌖ <b>${escapeHtml(data.profile.location)}</b></span>`,
      `<span>◷ <b>${escapeHtml(data.profile.availability)}</b></span>`,
      `<span>✉ <b>${escapeHtml(data.profile.email)}</b></span>`
    ].join('');
    $('#aboutText').textContent = data.profile.about;
    $('#personalQuote').textContent = data.profile.quote;
    $('#aboutFacts').innerHTML = [
      ['当前方向', data.profile.role],
      ['所在城市', data.profile.location],
      ['求职状态', data.profile.availability]
    ].map(([label, value]) => `<div class="about-fact"><small>${escapeHtml(label)}</small><strong>${escapeHtml(value)}</strong></div>`).join('');
  }

  function renderStats() {
    $('#stats').innerHTML = data.stats.map((stat) => `<div class="stat"><strong>${escapeHtml(stat.value)}</strong><span>${escapeHtml(stat.label)}</span></div>`).join('');
  }

  function renderAbout() {}

  function renderSkills() {
    $('#skillsGrid').innerHTML = data.skills.map((skill) => `<article class="skill-card"><div class="skill-icon">${escapeHtml(skill.icon)}</div><h3>${escapeHtml(skill.title)}</h3><div class="skill-items">${skill.items.map((item) => `<span>${escapeHtml(item)}</span>`).join('')}</div></article>`).join('');
  }

  function renderProjects() {
    const categories = ['全部', ...new Set(data.projects.map((project) => project.category).filter(Boolean))];
    if (!categories.includes(activeFilter)) activeFilter = '全部';
    $('#projectFilters').innerHTML = categories.map((category) => `<button class="filter-button ${category === activeFilter ? 'active' : ''}" type="button" data-filter="${escapeHtml(category)}">${escapeHtml(category)}</button>`).join('');
    const projects = activeFilter === '全部' ? data.projects : data.projects.filter((project) => project.category === activeFilter);
    $('#projectsGrid').innerHTML = projects.length ? projects.map((project, index) => {
      const originalIndex = data.projects.indexOf(project);
      const cover = safeUrl(project.cover);
      return `<article class="project-card">
        <div class="project-cover" style="--cover:${gradients[originalIndex % gradients.length]}">
          ${cover ? `<img src="${escapeHtml(cover)}" alt="${escapeHtml(project.title)}" loading="lazy">` : ''}
          <span class="project-cover-symbol">${escapeHtml(project.symbol || '↗')}</span>
          <span class="project-cover-code">${escapeHtml(project.category)} / ${escapeHtml(project.date)}</span>
        </div>
        <div class="project-body">
          <div class="project-topline"><span class="project-category">${escapeHtml(project.category)}</span><span class="project-date">${escapeHtml(project.date)}</span></div>
          <h3>${escapeHtml(project.title)}</h3><p>${escapeHtml(project.description)}</p>
          <div class="project-tags">${(project.tags || []).map((tag) => `<span>${escapeHtml(tag)}</span>`).join('')}</div>
          <div class="project-bottom"><div class="project-links">${project.github ? `<a href="${escapeHtml(safeUrl(project.github))}" target="_blank" rel="noopener noreferrer">GitHub ↗</a>` : ''}${project.demo ? `<a href="${escapeHtml(safeUrl(project.demo))}" target="_blank" rel="noopener noreferrer">在线演示 ↗</a>` : ''}</div><button class="detail-button" type="button" data-project="${originalIndex}">查看详情 <span>↗</span></button></div>
        </div></article>`;
    }).join('') : '<div class="empty-state">该分类下暂无项目，可在编辑模式中添加。</div>';
  }

  function renderMedia() {
    const globalMedia = data.links.filter((item) => item.type === 'image' || item.type === 'video');
    const projectMedia = data.projects.flatMap((project) => (project.media || []).filter((item) => item.type === 'image' || item.type === 'video').map((item) => ({ ...item, note: item.note || project.title })));
    const media = [...globalMedia, ...projectMedia];
    $('#media').hidden = media.length === 0;
    $('#mediaGallery').innerHTML = media.map((item) => `<article class="media-card">${item.type === 'image' ? `<img src="${escapeHtml(safeUrl(item.url))}" alt="${escapeHtml(item.label)}" loading="lazy">` : `<video src="${escapeHtml(safeUrl(item.url))}" controls preload="metadata"></video>`}<a href="${escapeHtml(safeUrl(item.url))}" target="_blank" rel="noopener noreferrer"><div>${escapeHtml(item.label)}<small>${escapeHtml(item.note || '')}</small></div><span>↗</span></a></article>`).join('');
  }

  function renderExperience() {
    $('#timeline').innerHTML = data.experience.map((item) => `<article class="timeline-item"><div class="timeline-card"><div class="timeline-meta"><span>${escapeHtml(item.org)}</span><span>${escapeHtml(item.date)}</span></div><h3>${escapeHtml(item.title)}</h3><p class="org">${escapeHtml(item.org)}</p><ul>${item.bullets.map((bullet) => `<li>${escapeHtml(bullet)}</li>`).join('')}</ul></div></article>`).join('');
    $('#educationList').innerHTML = data.education.map((item) => `<div class="education-item"><strong>${escapeHtml(item.school)}</strong><span>${escapeHtml(item.major)}</span><small>${escapeHtml(item.date)}</small></div>`).join('');
    $('#honorList').innerHTML = data.honors.map((item) => `<div class="honor-item"><span>✦</span><div>${escapeHtml(item.title)}<small>${escapeHtml(item.detail)}</small></div></div>`).join('');
  }

  function renderContact() {
    const links = [
      { label: '邮箱', value: data.profile.email, url: `mailto:${data.profile.email}`, note: 'EMAIL' },
      { label: '电话', value: data.profile.phone, url: `tel:${data.profile.phone}`, note: 'PHONE' },
      ...data.links.filter((item) => item.type === 'link' && !item.url.startsWith('mailto:') && !item.url.startsWith('tel:')).map((item) => ({ label: item.label, value: item.url.replace(/^https?:\/\//, ''), url: item.url, note: item.note || 'LINK' }))
    ];
    $('#contactLinks').innerHTML = links.map((item) => `<a class="contact-link" href="${escapeHtml(safeUrl(item.url))}" ${external(item.url) ? 'target="_blank" rel="noopener noreferrer"' : ''}><div><small>${escapeHtml(item.note)}</small><strong>${escapeHtml(item.value)}</strong></div><span>↗</span></a>`).join('');
  }

  function openProject(index) {
    const project = data.projects[index];
    if (!project) return;
    const cover = safeUrl(project.cover);
    const media = (project.media || []).map((item) => {
      const url = safeUrl(item.url);
      if (item.type === 'image') return `<img src="${escapeHtml(url)}" alt="${escapeHtml(item.label || project.title)}">`;
      if (item.type === 'video') return `<video src="${escapeHtml(url)}" controls preload="metadata"></video>`;
      return `<a class="media-link" href="${escapeHtml(url)}" target="_blank" rel="noopener noreferrer">${escapeHtml(item.label || '相关链接')}<span>↗</span></a>`;
    }).join('');
    $('#projectModalContent').innerHTML = `<div class="modal-cover" style="--cover:${gradients[index % gradients.length]}">${cover ? `<img src="${escapeHtml(cover)}" alt="${escapeHtml(project.title)}">` : ''}<span>${escapeHtml(project.category)} / ${escapeHtml(project.date)}</span></div><div class="modal-content"><h2 id="modalTitle">${escapeHtml(project.title)}</h2><div class="modal-meta">${escapeHtml(project.date)} · ${escapeHtml(project.category)}</div><p>${escapeHtml(project.description)}</p><h3>项目亮点</h3><ul>${project.bullets.map((bullet) => `<li>${escapeHtml(bullet)}</li>`).join('')}</ul><div class="project-tags">${(project.tags || []).map((tag) => `<span>${escapeHtml(tag)}</span>`).join('')}</div>${media ? `<h3>图片、视频与资料</h3><div class="modal-media">${media}</div>` : ''}<div class="modal-actions">${project.github ? `<a class="button button-dark" href="${escapeHtml(safeUrl(project.github))}" target="_blank" rel="noopener noreferrer">查看 GitHub ↗</a>` : ''}${project.demo ? `<a class="button button-light" href="${escapeHtml(safeUrl(project.demo))}" target="_blank" rel="noopener noreferrer">在线演示 ↗</a>` : ''}</div></div>`;
    $('#projectModal').hidden = false;
    document.body.style.overflow = 'hidden';
  }

  function closeProject() {
    $('#projectModal').hidden = true;
    document.body.style.overflow = '';
  }

  function openEditor() {
    $('#editorDrawer').classList.add('open');
    $('#editorDrawer').setAttribute('aria-hidden', 'false');
    $('#drawerBackdrop').hidden = false;
    document.body.style.overflow = 'hidden';
    renderEditor();
  }

  function closeEditor() {
    $('#editorDrawer').classList.remove('open');
    $('#editorDrawer').setAttribute('aria-hidden', 'true');
    $('#drawerBackdrop').hidden = true;
    document.body.style.overflow = '';
    persist();
  }

  function field(label, value, path, options = {}) {
    const type = options.type || 'text';
    const control = type === 'textarea'
      ? `<textarea data-path="${path}" placeholder="${escapeHtml(options.placeholder || '')}">${escapeHtml(value)}</textarea>`
      : `<input type="${type}" data-path="${path}" value="${escapeHtml(value)}" placeholder="${escapeHtml(options.placeholder || '')}">`;
    return `<div class="field"><label>${escapeHtml(label)}</label>${control}</div>`;
  }

  function renderEditor() {
    $$('#editorTabs button').forEach((button) => button.classList.toggle('active', button.dataset.tab === activeTab));
    const body = $('#editorBody');
    if (activeTab === 'profile') body.innerHTML = renderProfileEditor();
    if (activeTab === 'projects') body.innerHTML = renderProjectsEditor();
    if (activeTab === 'skills') body.innerHTML = renderSkillsEditor();
    if (activeTab === 'experience') body.innerHTML = renderExperienceEditor();
    if (activeTab === 'education') body.innerHTML = renderEducationEditor();
    if (activeTab === 'links') body.innerHTML = renderLinksEditor();
  }

  function renderProfileEditor() {
    const p = data.profile;
    return `<div class="form-section"><div class="form-section-header"><h3>基本资料</h3></div>
      ${field('姓名', p.name, 'profile.name')}${field('求职方向', p.role, 'profile.role')}${field('求职状态', p.status, 'profile.status')}
      ${field('首页简介', p.summary, 'profile.summary', { type: 'textarea' })}${field('关于我', p.about, 'profile.about', { type: 'textarea' })}${field('个人寄语', p.quote, 'profile.quote', { type: 'textarea' })}
      <div class="field-row">${field('所在城市', p.location, 'profile.location')}${field('到岗情况', p.availability, 'profile.availability')}</div>
      <div class="field-row">${field('电话', p.phone, 'profile.phone')}${field('邮箱', p.email, 'profile.email', { type: 'email' })}</div>
      ${field('个人标签（用逗号分隔）', p.tags.join('、'), 'profile.tags')}
      </div><div class="form-section"><div class="form-section-header"><h3>数据概览</h3></div>${data.stats.map((stat, index) => `<div class="field-row">${field('数字', stat.value, `stats.${index}.value`)}${field('说明', stat.label, `stats.${index}.label`)}</div>`).join('')}</div>`;
  }

  function renderProjectsEditor() {
    return `${data.projects.map((project, index) => `<div class="form-section"><div class="form-section-header"><h3>${escapeHtml(project.title || `项目 ${index + 1}`)}</h3><button type="button" data-action="delete-project" data-index="${index}">删除项目</button></div>
      ${field('项目名称', project.title, `projects.${index}.title`)}
      <div class="field-row">${field('分类', project.category, `projects.${index}.category`)}${field('时间', project.date, `projects.${index}.date`)}</div>
      ${field('项目简介', project.description, `projects.${index}.description`, { type: 'textarea' })}
      ${field('项目亮点（每行一条）', project.bullets.join('\n'), `projects.${index}.bullets`, { type: 'textarea' })}
      ${field('技术标签（用逗号分隔）', (project.tags || []).join('、'), `projects.${index}.tags`)}
      <div class="field-row">${field('GitHub 链接', project.github, `projects.${index}.github`)}${field('在线演示链接', project.demo, `projects.${index}.demo`)}</div>
      <div class="field-row">${field('封面图片地址', project.cover, `projects.${index}.cover`)}${field('封面符号', project.symbol, `projects.${index}.symbol`)}</div>
      ${renderMediaEditor(project.media || [], `projects.${index}.media`)}
      </div>`).join('')}<button class="add-button" type="button" data-action="add-project">＋ 添加项目</button>`;
  }

  function renderMediaEditor(media, path) {
    return `<div class="media-editor"><label>图片 / 视频 / 链接</label>${media.map((item, index) => `<div class="media-row"><select data-path="${path}.${index}.type"><option value="image" ${item.type === 'image' ? 'selected' : ''}>图片</option><option value="video" ${item.type === 'video' ? 'selected' : ''}>视频</option><option value="link" ${item.type === 'link' ? 'selected' : ''}>链接</option></select><input data-path="${path}.${index}.url" value="${escapeHtml(item.url)}" placeholder="图片、视频或网页 URL"><button type="button" data-action="delete-media" data-path="${path}" data-index="${index}" aria-label="删除媒体">×</button></div><div class="field"><input data-path="${path}.${index}.label" value="${escapeHtml(item.label || '')}" placeholder="媒体名称"></div>`).join('')}<button class="add-button" type="button" data-action="add-media" data-path="${path}">＋ 添加媒体</button></div>`;
  }

  function renderSkillsEditor() {
    return `${data.skills.map((skill, index) => `<div class="form-section"><div class="form-section-header"><h3>${escapeHtml(skill.title)}</h3><button type="button" data-action="delete-simple" data-collection="skills" data-index="${index}">删除</button></div><div class="field-row">${field('分类名称', skill.title, `skills.${index}.title`)}${field('图标', skill.icon, `skills.${index}.icon`)}</div>${field('技能项（用逗号分隔）', skill.items.join('、'), `skills.${index}.items`)}</div>`).join('')}<button class="add-button" type="button" data-action="add-simple" data-collection="skills">＋ 添加技能分类</button>`;
  }

  function renderExperienceEditor() {
    return `${data.experience.map((item, index) => `<div class="form-section"><div class="form-section-header"><h3>${escapeHtml(item.title)}</h3><button type="button" data-action="delete-simple" data-collection="experience" data-index="${index}">删除</button></div>${field('经历名称', item.title, `experience.${index}.title`)}${field('公司 / 组织', item.org, `experience.${index}.org`)}${field('时间', item.date, `experience.${index}.date`)}${field('描述（每行一条）', item.bullets.join('\n'), `experience.${index}.bullets`, { type: 'textarea' })}</div>`).join('')}<button class="add-button" type="button" data-action="add-simple" data-collection="experience">＋ 添加经历</button>`;
  }

  function renderEducationEditor() {
    return `<div class="form-section"><div class="form-section-header"><h3>教育背景</h3></div>${data.education.map((item, index) => `<div class="form-section"><div class="form-section-header"><h3>${escapeHtml(item.school)}</h3><button type="button" data-action="delete-simple" data-collection="education" data-index="${index}">删除</button></div>${field('学校', item.school, `education.${index}.school`)}${field('专业', item.major, `education.${index}.major`)}${field('时间', item.date, `education.${index}.date`)}</div>`).join('')}<button class="add-button" type="button" data-action="add-simple" data-collection="education">＋ 添加教育经历</button></div><div class="form-section"><div class="form-section-header"><h3>证书与荣誉</h3></div>${data.honors.map((item, index) => `<div class="field-row"><div class="field"><label>名称</label><input data-path="honors.${index}.title" value="${escapeHtml(item.title)}"></div><div class="field"><label>说明</label><input data-path="honors.${index}.detail" value="${escapeHtml(item.detail)}"></div></div><button type="button" data-action="delete-simple" data-collection="honors" data-index="${index}" style="border:0;background:none;color:#d95151;font-size:11px;margin-bottom:12px">删除</button>`).join('')}<button class="add-button" type="button" data-action="add-simple" data-collection="honors">＋ 添加证书或荣誉</button></div>`;
  }

  function renderLinksEditor() {
    return `<div class="form-section"><div class="form-section-header"><h3>站外链接与媒体</h3></div><p style="font-size:11px;color:var(--muted);margin-top:0">支持 GitHub、在线演示、图片、MP4 / WebM 视频和普通网页链接。图片也可以使用项目内路径，例如 assets/ct-classifier.png。</p>${data.links.map((item, index) => `<div class="form-section"><div class="form-section-header"><h3>${escapeHtml(item.label || `链接 ${index + 1}`)}</h3><button type="button" data-action="delete-simple" data-collection="links" data-index="${index}">删除</button></div>${field('名称', item.label, `links.${index}.label`)}<div class="field"><label>类型</label><select data-path="links.${index}.type"><option value="link" ${item.type === 'link' ? 'selected' : ''}>链接</option><option value="image" ${item.type === 'image' ? 'selected' : ''}>图片</option><option value="video" ${item.type === 'video' ? 'selected' : ''}>视频</option></select></div>${field('URL 或图片路径', item.url, `links.${index}.url`)}${field('说明', item.note, `links.${index}.note`)}</div>`).join('')}<button class="add-button" type="button" data-action="add-simple" data-collection="links">＋ 添加链接或媒体</button></div>`;
  }

  function setPath(path, rawValue) {
    const parts = path.split('.');
    let target = data;
    while (parts.length > 1) target = target[parts.shift()];
    const key = parts[0];
    let value = rawValue;
    if (key === 'tags' || key === 'items') value = rawValue.split(/[、,，]/).map((item) => item.trim()).filter(Boolean);
    if (key === 'bullets') value = splitLines(rawValue);
    target[key] = value;
  }

  function handleEditorInput(event) {
    const input = event.target.closest('[data-path]');
    if (!input) return;
    setPath(input.dataset.path, input.value);
    persist();
    renderPage();
  }

  function handleEditorClick(event) {
    const tab = event.target.closest('[data-tab]');
    if (tab) { activeTab = tab.dataset.tab; renderEditor(); return; }
    const button = event.target.closest('[data-action]');
    if (!button) return;
    const action = button.dataset.action;
    if (action === 'add-project') data.projects.push({ title: '新项目', category: '项目', date: '', description: '', bullets: [], tags: [], github: '', demo: '', cover: '', symbol: '↗', media: [] });
    if (action === 'delete-project') data.projects.splice(Number(button.dataset.index), 1);
    if (action === 'add-simple') {
      const collection = button.dataset.collection;
      const templates = { skills: { title: '新技能分类', icon: '＋', items: [] }, experience: { title: '新经历', org: '', date: '', bullets: [] }, education: { school: '学校名称', major: '专业', date: '' }, honors: { title: '证书 / 荣誉', detail: '' }, links: { label: '新链接', url: '', type: 'link', note: '' } };
      data[collection].push(clone(templates[collection]));
    }
    if (action === 'delete-simple') data[button.dataset.collection].splice(Number(button.dataset.index), 1);
    if (action === 'add-media' || action === 'delete-media') {
      const parts = button.dataset.path.split('.');
      let target = data;
      while (parts.length > 1) target = target[parts.shift()];
      const list = target[parts[0]];
      if (action === 'add-media') list.push({ type: 'link', url: '', label: '' });
      else list.splice(Number(button.dataset.index), 1);
    }
    persist(); renderEditor(); renderPage();
  }

  function exportJson() {
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement('a');
    anchor.href = url; anchor.download = 'resume-data.json'; anchor.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    showToast('简历数据已导出');
  }

  async function copyText(text, success) {
    try {
      await navigator.clipboard.writeText(text);
      showToast(success || '已复制');
    } catch (error) {
      const area = document.createElement('textarea');
      area.value = text; document.body.appendChild(area); area.select(); document.execCommand('copy'); area.remove();
      showToast(success || '已复制');
    }
  }

  function bindEvents() {
    $('#editToggle').addEventListener('click', openEditor);
    $('#editFab').addEventListener('click', openEditor);
    $('#closeEditor').addEventListener('click', closeEditor);
    $('#doneEditing').addEventListener('click', closeEditor);
    $('#drawerBackdrop').addEventListener('click', closeEditor);
    $('#editorTabs').addEventListener('click', handleEditorClick);
    $('#editorBody').addEventListener('input', handleEditorInput);
    $('#editorBody').addEventListener('change', handleEditorInput);
    $('#editorBody').addEventListener('click', handleEditorClick);
    $('#exportData').addEventListener('click', exportJson);
    $('#exportDataTop').addEventListener('click', exportJson);
    $('#printResume').addEventListener('click', () => window.print());
    $('#importData').addEventListener('click', () => $('#importFile').click());
    $('#importFile').addEventListener('change', async (event) => {
      const file = event.target.files[0];
      if (!file) return;
      try {
        const imported = JSON.parse(await file.text());
        if (!imported.profile || !Array.isArray(imported.projects) || !Array.isArray(imported.skills)) throw new Error('invalid');
        data = { ...clone(defaultData), ...imported };
        persist(); renderPage(); renderEditor(); showToast('导入成功');
      } catch (error) { showToast('导入失败，请选择正确的简历 JSON 文件'); }
      event.target.value = '';
    });
    $('#resetData').addEventListener('click', () => {
      if (confirm('确定恢复默认简历内容吗？当前浏览器中的修改会被覆盖，建议先导出 JSON 备份。')) {
        data = clone(defaultData); persist(); renderPage(); renderEditor(); showToast('已恢复默认内容');
      }
    });
    $('#projectFilters').addEventListener('click', (event) => {
      const button = event.target.closest('[data-filter]');
      if (!button) return;
      activeFilter = button.dataset.filter; renderProjects();
    });
    $('#projectsGrid').addEventListener('click', (event) => {
      const button = event.target.closest('[data-project]');
      if (button) openProject(Number(button.dataset.project));
    });
    $('#closeProjectModal').addEventListener('click', closeProject);
    $('#projectModal').addEventListener('click', (event) => { if (event.target === $('#projectModal')) closeProject(); });
    $('#copyEmailTop').addEventListener('click', () => copyText(data.profile.email, '邮箱已复制'));
    $('#menuToggle').addEventListener('click', () => {
      const nav = $('#mobileNav'); nav.hidden = !nav.hidden;
      $('#menuToggle').setAttribute('aria-expanded', String(!nav.hidden));
    });
    $$('#mobileNav a').forEach((link) => link.addEventListener('click', () => { $('#mobileNav').hidden = true; $('#menuToggle').setAttribute('aria-expanded', 'false'); }));
    $('#themeToggle').addEventListener('click', () => {
      const next = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
      document.documentElement.dataset.theme = next; localStorage.setItem(THEME_KEY, next);
    });
    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape') { closeProject(); if ($('#editorDrawer').classList.contains('open')) closeEditor(); }
    });
  }

  async function init() {
    const savedTheme = localStorage.getItem(THEME_KEY);
    if (savedTheme) document.documentElement.dataset.theme = savedTheme;
    $('#currentYear').textContent = new Date().getFullYear();
    bindEvents(); renderPage();
    if (!localStorage.getItem(STORAGE_KEY)) {
      try {
        const response = await fetch('resume-data.json', { cache: 'no-store' });
        if (response.ok) {
          const published = await response.json();
          if (published.profile && Array.isArray(published.projects) && Array.isArray(published.skills)) {
            data = { ...clone(defaultData), ...published };
            renderPage();
          }
        }
      } catch (error) {
        console.info('未找到发布数据文件，使用网页内置默认简历。');
      }
    }
  }

  init();
})();
