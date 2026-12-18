const fs = require('fs');
const path = require('path');

const VAZIOS = new Set(['area', 'base', 'br', 'col', 'embed', 'hr', 'img', 'input', 'link', 'meta', 'source', 'track', 'wbr']);
const BRUTOS = new Set(['script', 'style']);
const BRUTOS_ARROBA = ['RenderBody', 'RenderSection', 'Component.', 'Html.Raw', 'Html.Partial'];

function pularString(s, i) {
    const aspas = s[i];
    i++;
    while (i < s.length && s[i] !== aspas) {
        if (s[i] === '\\') {
            i++;
        }
        i++;
    }
    return i + 1;
}

function balanceado(s, i) {
    const abre = s[i];
    const fecha = { '(': ')', '{': '}', '[': ']' }[abre];
    let profundidade = 0;
    while (i < s.length) {
        const c = s[i];
        if (c === '"' || c === "'" || c === '`') {
            i = pularString(s, i);
            continue;
        }
        if (c === abre) {
            profundidade++;
        } else if (c === fecha) {
            profundidade--;
            if (profundidade === 0) {
                return i + 1;
            }
        }
        i++;
    }
    throw new Error('Delimitador nao fechado: ' + s.slice(i - 40, i));
}

function lerAtributos(s, i) {
    const inicio = i;
    i++;
    const nome = /^[\w:.-]+/.exec(s.slice(i))[0];
    i += nome.length;
    const atributos = [];
    let autoFecha = false;
    while (true) {
        while (/\s/.test(s[i] ?? '')) {
            i++;
        }
        if (s[i] === '>') {
            i++;
            break;
        }
        if (s[i] === '/' && s[i + 1] === '>') {
            autoFecha = true;
            i += 2;
            break;
        }
        const m = /^[^\s=>\/]+/.exec(s.slice(i));
        if (!m) {
            throw new Error('Atributo invalido em: ' + s.slice(i, i + 60));
        }
        const attr = { nome: m[0], valor: null };
        i += m[0].length;
        while (/\s/.test(s[i] ?? '')) {
            i++;
        }
        if (s[i] === '=') {
            i++;
            while (/\s/.test(s[i] ?? '')) {
                i++;
            }
            if (s[i] === '"' || s[i] === "'") {
                const aspas = s[i];
                i++;
                const comeco = i;
                while (s[i] !== aspas) {
                    if (s[i] === '@' && s[i + 1] === '@') {
                        i += 2;
                    } else if (s[i] === '@' && s[i + 1] === '(') {
                        i = balanceado(s, i + 1);
                    } else if (s[i] === '@' && /[A-Za-z_]/.test(s[i + 1] ?? '') && !/[A-Za-z0-9]/.test(s[i - 1] ?? '')) {
                        i = exprImplicita(s, i + 1).fim;
                    } else {
                        i++;
                    }
                }
                attr.valor = s.slice(comeco, i);
                attr.aspas = aspas;
                i++;
            } else {
                const comeco = i;
                while (!/[\s>]/.test(s[i] ?? '')) {
                    i++;
                }
                attr.valor = s.slice(comeco, i);
                attr.aspas = '"';
            }
        }
        atributos.push(attr);
    }
    return { nome, atributos, autoFecha, fim: i, inicio };
}

function elementoCompleto(s, i) {
    let profundidade = 0;
    while (i < s.length) {
        if (s[i] !== '<') {
            i++;
            continue;
        }
        if (s.startsWith('<!--', i)) {
            i = s.indexOf('-->', i) + 3;
            continue;
        }
        if (s[i + 1] === '/') {
            i = s.indexOf('>', i) + 1;
            profundidade--;
            if (profundidade === 0) {
                return i;
            }
            continue;
        }
        if (!/[a-zA-Z]/.test(s[i + 1] ?? '')) {
            i++;
            continue;
        }
        const tag = lerAtributos(s, i);
        i = tag.fim;
        const nome = tag.nome.toLowerCase();
        if (tag.autoFecha || VAZIOS.has(nome)) {
            if (profundidade === 0) {
                return i;
            }
            continue;
        }
        if (BRUTOS.has(nome)) {
            i = s.indexOf('</' + nome, i);
            i = s.indexOf('>', i) + 1;
            if (profundidade === 0) {
                return i;
            }
            continue;
        }
        profundidade++;
    }
    throw new Error('Elemento nao fechado');
}

function exprImplicita(s, i) {
    const inicio = i;
    while (/[A-Za-z0-9_]/.test(s[i] ?? '')) {
        i++;
    }
    while (true) {
        if (s[i] === '.' && /[A-Za-z_]/.test(s[i + 1] || '')) {
            i++;
            while (/[A-Za-z0-9_]/.test(s[i] ?? '')) {
                i++;
            }
        } else if (s[i] === '(' || s[i] === '[') {
            i = balanceado(s, i);
        } else {
            break;
        }
    }
    return { texto: s.slice(inicio, i), fim: i };
}

function emitirExpr(expr) {
    const bruto = BRUTOS_ARROBA.some(p => expr.startsWith(p));
    return bruto ? '__o+=(' + expr + ');\n' : '__o+=__esc(' + expr + ');\n';
}

function valorParaPartes(valor) {
    const partes = [];
    let texto = '';
    let i = 0;
    while (i < valor.length) {
        if (valor[i] === '@') {
            if (valor[i + 1] === '@') {
                texto += '@';
                i += 2;
                continue;
            }
            if (/[A-Za-z0-9]/.test(valor[i - 1] || '') && /[A-Za-z0-9]/.test(valor[i + 1] || '')) {
                texto += '@';
                i++;
                continue;
            }
            if (texto) {
                partes.push({ literal: texto });
                texto = '';
            }
            if (valor[i + 1] === '(') {
                const fim = balanceado(valor, i + 1);
                partes.push({ expr: valor.slice(i + 2, fim - 1) });
                i = fim;
            } else {
                const r = exprImplicita(valor, i + 1);
                partes.push({ expr: r.texto });
                i = r.fim;
            }
            continue;
        }
        texto += valor[i];
        i++;
    }
    if (texto) {
        partes.push({ literal: texto });
    }
    return partes;
}

function valorEmJs(partes) {
    return partes.map(p => p.literal !== undefined ? JSON.stringify(p.literal) : '__esc(' + p.expr + ')').join('+') || '""';
}

function aspExpr(valor) {
    const partes = valorParaPartes(valor);
    if (partes.length === 1 && partes[0].expr !== undefined) {
        return partes[0].expr;
    }
    return partes.map(p => p.literal !== undefined ? JSON.stringify(p.literal) : '(' + p.expr + ')').join('+') || '""';
}

function prefixarBase(valor) {
    return valor.startsWith('~/') ? '@(BASE)' + valor.slice(2) : valor;
}

function compilarTag(tag, js) {
    const nome = tag.nome.toLowerCase();
    const asp = {};
    const rotas = [];
    const normais = [];
    for (const a of tag.atributos) {
        if (a.nome.startsWith('asp-route-')) {
            rotas.push({ chave: a.nome.slice(10), valor: aspExpr(a.valor) });
        } else if (a.nome.startsWith('asp-')) {
            asp[a.nome] = a.valor;
        } else {
            normais.push(a);
        }
    }
    const suportados = ['asp-controller', 'asp-action', 'asp-for', 'asp-validation-for', 'asp-validation-summary', 'asp-append-version', 'asp-items', 'asp-fragment'];
    const desconhecidos = Object.keys(asp).filter(k => !suportados.includes(k));
    if (desconhecidos.length) {
        throw new Error('Tag helper nao suportado: ' + desconhecidos.join(', '));
    }
    const versao = asp['asp-append-version'] !== undefined;
    let corpoExtra = '';
    let tokenPost = false;

    js.texto += '<' + tag.nome;

    for (const a of normais) {
        if (a.valor === null) {
            js.texto += ' ' + a.nome;
            continue;
        }
        let valor = a.valor;
        if (a.nome === 'class' && asp['asp-validation-for'] !== undefined) {
            valor += ' @(__classeValidacao(ModelState,' + JSON.stringify(asp['asp-validation-for']) + '))';
        }
        if (a.nome === 'class' && asp['asp-validation-summary'] !== undefined) {
            valor += ' @(__classeResumo(ModelState,' + JSON.stringify(asp['asp-validation-summary']) + '))';
        }
        if (a.nome === 'class' && asp['asp-for'] !== undefined && nome !== 'label') {
            valor += '@(__classeCampo(ModelState,' + JSON.stringify(asp['asp-for']) + '))';
        }
        const eUrl = (a.nome === 'src' || a.nome === 'href') && valor.startsWith('~/');
        valor = prefixarBase(valor);
        const partes = valorParaPartes(valor);
        if (partes.length === 1 && partes[0].expr !== undefined) {
            js.flush();
            js.codigo += '__o+=__attr(' + JSON.stringify(a.nome) + ',' + partes[0].expr + ');\n';
            continue;
        }
        const semExpr = partes.every(p => p.literal !== undefined);
        if (semExpr) {
            js.texto += ' ' + a.nome + '="' + partes.map(p => p.literal).join('') + (eUrl && versao ? '?v=1' : '') + '"';
            continue;
        }
        js.texto += ' ' + a.nome + '="';
        js.flush();
        js.codigo += '__o+=' + valorEmJs(partes) + (eUrl && versao ? '+"?v=1"' : '') + ';\n';
        js.texto += '"';
    }

    if (asp['asp-controller'] !== undefined || asp['asp-action'] !== undefined) {
        const rota = '{' + rotas.map(r => JSON.stringify(r.chave) + ':' + r.valor).join(',') + '}';
        const controlador = asp['asp-controller'] !== undefined ? aspExpr(asp['asp-controller']) : 'null';
        const acao = asp['asp-action'] !== undefined ? aspExpr(asp['asp-action']) : 'null';
        const atributoUrl = nome === 'form' ? 'action' : 'href';
        js.texto += ' ' + atributoUrl + '="';
        js.flush();
        js.codigo += '__o+=__esc(Url.Action(' + acao + ',' + controlador + ',' + rota + '));\n';
        js.texto += asp['asp-fragment'] !== undefined ? '#' + asp['asp-fragment'] : '';
        js.texto += '"';
        const metodo = normais.find(a => a.nome === 'method');
        tokenPost = nome === 'form' && !(metodo && metodo.valor.toLowerCase() === 'get');
        if (tokenPost && !metodo) {
            js.texto += ' method="post"';
        }
    }

    if (asp['asp-for'] !== undefined) {
        const campo = JSON.stringify(asp['asp-for']);
        js.flush();
        if (nome === 'input') {
            js.codigo += '__o+=Campos.input(ModeloTipo,Model,' + campo + ',' + JSON.stringify(normais.map(a => a.nome)) + ');\n';
        } else if (nome === 'select') {
            js.codigo += '__o+=Campos.select(ModeloTipo,Model,' + campo + ');\n';
        } else if (nome === 'label') {
            js.texto += ' for="' + asp['asp-for'] + '"';
            if (js.rotuloVazio) {
                corpoExtra = 'Campos.rotulo(ModeloTipo,' + campo + ')';
            }
        } else {
            throw new Error('asp-for nao suportado em <' + nome + '>');
        }
    }

    if (asp['asp-validation-for'] !== undefined) {
        js.texto += ' data-valmsg-for="' + asp['asp-validation-for'] + '" data-valmsg-replace="true"';
        corpoExtra = '(ModelState&&ModelState[' + JSON.stringify(asp['asp-validation-for']) + '])||""';
    }

    if (asp['asp-validation-summary'] !== undefined) {
        js.texto += ' data-valmsg-summary="true"';
        corpoExtra = '__resumoValidacao(ModelState,' + JSON.stringify(asp['asp-validation-summary']) + ')';
    }

    js.texto += tag.autoFecha ? ' />' : '>';
    if (tokenPost) {
        js.texto += '<input name="__RequestVerificationToken" type="hidden" value="demo" />';
    }
    if (corpoExtra) {
        js.flush();
        js.codigo += (asp['asp-validation-summary'] !== undefined ? '__o+=' + corpoExtra : '__o+=__esc(' + corpoExtra + ')') + ';\n';
    }
}

function novoEmissor() {
    const js = {
        texto: '',
        codigo: '',
        flush() {
            if (this.texto) {
                this.codigo += '__o+=' + JSON.stringify(this.texto) + ';\n';
                this.texto = '';
            }
        }
    };
    return js;
}

function compilarMarkup(s) {
    const js = novoEmissor();
    let i = 0;
    while (i < s.length) {
        const c = s[i];
        if (c === '@') {
            if (s[i + 1] === '@') {
                js.texto += '@';
                i += 2;
                continue;
            }
            if (/[A-Za-z0-9]/.test(s[i - 1] || '') && /[A-Za-z0-9]/.test(s[i + 1] || '')) {
                js.texto += '@';
                i++;
                continue;
            }
            js.flush();
            const r = lerArroba(s, i);
            js.codigo += r.js;
            i = r.fim;
            continue;
        }
        if (c === '<') {
            if (s.startsWith('<text>', i)) {
                i += 6;
                continue;
            }
            if (s.startsWith('</text>', i)) {
                i += 7;
                continue;
            }
            if (s.startsWith('<partial', i)) {
                const tag = lerAtributos(s, i);
                const nome = tag.atributos.find(a => a.nome === 'name').valor;
                const modelo = tag.atributos.find(a => a.nome === 'model');
                js.flush();
                js.codigo += '__o+=__partial(' + JSON.stringify(nome) + ',' + (modelo ? modelo.valor : 'undefined') + ',ctx);\n';
                i = tag.fim;
                continue;
            }
            if (/[a-zA-Z]/.test(s[i + 1] || '')) {
                const tag = lerAtributos(s, i);
                js.rotuloVazio = tag.nome.toLowerCase() === 'label' && /^\s*<\/label>/.test(s.slice(tag.fim));
                compilarTag(tag, js);
                i = tag.fim;
                const itens = tag.nome.toLowerCase() === 'select' ? tag.atributos.find(a => a.nome === 'asp-items') : null;
                if (itens) {
                    const fecho = s.indexOf('</select>', i);
                    const interno = compilarMarkup(s.slice(i, fecho));
                    js.flush();
                    js.codigo += interno;
                    js.codigo += '__o+=Campos.opcoes(' + itens.valor + ',Model,' + JSON.stringify(tag.atributos.find(a => a.nome === 'asp-for').valor) + ');\n';
                    i = fecho;
                }
                continue;
            }
        }
        js.texto += c;
        i++;
    }
    js.flush();
    return js.codigo;
}

function lerCondicional(s, i) {
    let js = '';
    const kw = /^(if|foreach|for|while)\b/.exec(s.slice(i))[1];
    i += kw.length;
    while (/\s/.test(s[i] ?? '')) {
        i++;
    }
    const fimCab = balanceado(s, i);
    let cab = s.slice(i, fimCab);
    i = fimCab;
    while (/\s/.test(s[i] ?? '')) {
        i++;
    }
    if (kw === 'foreach') {
        cab = cab.replace(/^\(\s*var\s+\(([^)]*)\)\s+in\s+/, '(const [$1] of ').replace(/^\(\s*var\s+(\w+)\s+in\s+/, '(const $1 of ');
        js += 'for ' + cab;
    } else {
        js += kw + ' ' + cab;
    }
    const bloco = lerBloco(s, i);
    js += ' {\n' + bloco.js + '}\n';
    i = bloco.fim;
    if (kw === 'if') {
        while (true) {
            let j = i;
            while (/\s/.test(s[j] || '')) {
                j++;
            }
            if (!/^else\b/.test(s.slice(j))) {
                break;
            }
            j += 4;
            while (/\s/.test(s[j] ?? '')) {
                j++;
            }
            if (/^if\b/.test(s.slice(j))) {
                j += 2;
                while (/\s/.test(s[j] ?? '')) {
                    j++;
                }
                const f = balanceado(s, j);
                const b = lerBloco(s, skipEspaco(s, f));
                js += 'else if ' + s.slice(j, f) + ' {\n' + b.js + '}\n';
                i = b.fim;
            } else {
                const b = lerBloco(s, j);
                js += 'else {\n' + b.js + '}\n';
                i = b.fim;
                break;
            }
        }
    }
    return { js, fim: i };
}

function skipEspaco(s, i) {
    while (/\s/.test(s[i] ?? '')) {
        i++;
    }
    return i;
}

function lerBloco(s, i) {
    if (s[i] !== '{') {
        throw new Error('Esperado { em: ' + s.slice(i, i + 40));
    }
    i++;
    let js = '';
    while (true) {
        i = skipEspaco(s, i);
        if (s[i] === '}') {
            return { js, fim: i + 1 };
        }
        if (s[i] === '<' && /[a-zA-Z]/.test(s[i + 1] || '')) {
            const fim = elementoCompleto(s, i);
            js += compilarMarkup(s.slice(i, fim));
            if (!s.startsWith('<text', i)) {
                js += '__o+="\\n";\n';
            }
            i = fim;
            continue;
        }
        if (s[i] === '@' && /^(if|foreach|for|while)\b/.test(s.slice(i + 1))) {
            i++;
        }
        if (/^(if|foreach|for|while)\b/.test(s.slice(i))) {
            const r = lerCondicional(s, i);
            js += r.js;
            i = r.fim;
            continue;
        }
        const inicio = i;
        while (i < s.length) {
            const c = s[i];
            if (c === '"' || c === "'" || c === '`') {
                i = pularString(s, i);
            } else if (c === '(' || c === '[' || c === '{') {
                i = balanceado(s, i);
            } else if (c === ';') {
                i++;
                break;
            } else if (c === '}') {
                break;
            } else {
                i++;
            }
        }
        js += s.slice(inicio, i) + '\n';
    }
}

function lerArroba(s, i) {
    const resto = s.slice(i + 1);
    if (resto[0] === '{') {
        const b = lerBloco(s, i + 1);
        return { js: b.js, fim: b.fim };
    }
    if (/^(if|foreach|for|while)\b/.test(resto)) {
        return lerCondicional(s, i + 1);
    }
    const secao = /^section\s+(\w+)\s*/.exec(resto);
    if (secao) {
        const b = lerBloco(s, i + 1 + secao[0].length);
        const js = 'secoes.' + secao[1] + '=(function(){let __o="";\n' + b.js + 'return __o;})();\n';
        return { js, fim: b.fim };
    }
    if (resto[0] === '(') {
        const fim = balanceado(s, i + 1);
        return { js: emitirExpr(s.slice(i + 2, fim - 1)), fim };
    }
    let inicio = i + 1;
    const await_ = /^await\s+/.exec(resto);
    if (await_) {
        inicio += await_[0].length;
    }
    const r = exprImplicita(s, inicio);
    let expr = r.texto.replace(/^RenderSectionAsync/, 'RenderSection');
    return { js: emitirExpr(expr), fim: r.fim };
}

function compilarView(nome, fonte) {
    let texto = fonte.replace(/^\uFEFF/, '');
    const modelo = /^@model\s+([\w.]+)/m.exec(texto);
    texto = texto.replace(/^@(model|using|inject|addTagHelper)\b.*\r?\n/gm, '');
    const corpo = compilarMarkup(texto);
    const tipo = modelo ? modelo[1].split('.').pop() : '';
    return 'Views[' + JSON.stringify(nome) + ']=function(Model,ctx){\n' +
        'const {ViewData,ViewBag,User,Context,Url,Dados,Antiforgery,Component,ViewContext,RenderBody,RenderSection,ModelState,TempData}=ctx;\n' +
        'const secoes={};let Layout;let __o="";\n' +
        'const ModeloTipo=' + JSON.stringify(tipo) + ';\n' +
        corpo +
        'return {html:__o,layout:Layout,secoes};\n};\n';
}

function compilarPasta(entrada, saida) {
    let resultado = '"use strict";\nvar Views = self.Views || (self.Views = {});\n';
    function varrer(pasta) {
        for (const item of fs.readdirSync(pasta, { withFileTypes: true })) {
            const completo = path.join(pasta, item.name);
            if (item.isDirectory()) {
                varrer(completo);
            } else if (item.name.endsWith('.cshtml')) {
                const relativo = path.relative(entrada, completo).replace(/\\/g, '/').replace(/\.cshtml$/, '');
                resultado += compilarView(relativo, fs.readFileSync(completo, 'utf8'));
            }
        }
    }
    varrer(entrada);
    fs.writeFileSync(saida, resultado);
    console.log('Views compiladas em ' + saida);
}

compilarPasta(path.resolve(process.argv[2]), path.resolve(process.argv[3]));
