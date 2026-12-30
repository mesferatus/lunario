import hljs from 'highlight.js/lib/core'
import bash from 'highlight.js/lib/languages/bash'
import css from 'highlight.js/lib/languages/css'
import dockerfile from 'highlight.js/lib/languages/dockerfile'
import http from 'highlight.js/lib/languages/http'
import java from 'highlight.js/lib/languages/java'
import javascript from 'highlight.js/lib/languages/javascript'
import json from 'highlight.js/lib/languages/json'
import powershell from 'highlight.js/lib/languages/powershell'
import python from 'highlight.js/lib/languages/python'
import sql from 'highlight.js/lib/languages/sql'
import xml from 'highlight.js/lib/languages/xml'
import yaml from 'highlight.js/lib/languages/yaml'

for (const [n, l] of Object.entries({ bash, css, dockerfile, http, java, javascript, json, powershell, python, sql, xml, yaml })) hljs.registerLanguage(n, l)
/** o código com as cores, ou nada se a linguagem não é conhecida */
export const colorir = (texto: string, ling: string) => hljs.getLanguage(ling) ? hljs.highlight(texto, { language: ling }).value : null
