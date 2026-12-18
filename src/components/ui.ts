const labels = {
  en: {
    guides: 'Guides', models: 'Models', site: 'Open Lantis', console: 'Console',
    filter: 'Filter pages…', empty: 'No matching pages', copy: 'Copy page', copied: 'Copied',
    failed: 'Copy failed', link: 'Copy link', more: 'More options', save: 'Download as text',
    key: 'Get your API key', create: 'Create API key',
    pitch: 'Create a key in the console to send your first request to Lantis.',
  },
  es: {
    guides: 'Guías', models: 'Modelos', site: 'Abrir Lantis', console: 'Consola',
    filter: 'Filtrar páginas…', empty: 'Sin resultados', copy: 'Copiar página', copied: 'Copiado',
    failed: 'Error al copiar', link: 'Copiar enlace', more: 'Más opciones', save: 'Descargar como texto',
    key: 'Obtén tu clave de API', create: 'Crear clave de API',
    pitch: 'Crea una clave en la consola para enviar tu primera solicitud a Lantis.',
  },
  zh: {
    guides: '指南', models: '模型', site: '打开 Lantis', console: '控制台',
    filter: '筛选页面…', empty: '没有匹配的页面', copy: '复制页面内容', copied: '已复制',
    failed: '复制失败', link: '复制链接', more: '更多操作', save: '下载为文本',
    key: '获取 API Key', create: '创建 API Key',
    pitch: '在控制台创建一把 API Key，选择可用模型，向 Lantis 发送第一次请求。',
  },
};

export function ui(locale?: string) {
  const lang = locale === 'zh' || locale === 'es' ? locale : 'en';
  return { ...labels[lang], home: lang === 'en' ? '/' : `/${lang}/` };
}
