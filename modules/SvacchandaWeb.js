/*! Svacchanda -- Web app. License: GPL-3. Ivan Nandī (Voronin), 2026 */

import { schemeList, engine } from './svacchanda-transliterator.js';
//import { ClassAttributor } from 'https://cdn.jsdelivr.net/npm/parchment@3.0.0/dist/parchment.min.js';

const parchment = Quill.import('parchment')
const { ClassAttributor,Scope } = parchment

const FoundClass = new ClassAttributor('found', 'found', { scope: Scope.INLINE })
Quill.register({
    'formats/found': FoundClass,
    'attributors/class/found': FoundClass
}, true)

/*
const Inline = Quill.import('blots/inline')
class FoundBlot extends Inline {
    static blotName = 'found';
    static tagName = 'SPAN';
    static className = 'found';

//    static create(value) {
//        const node = super.create()
//        node.classList.add('found')
//        return node
//    }
}
Quill.register(FoundBlot)
*/

const Delta = Quill.import('delta')

function getLocalStorage(key) {
    const val = localStorage.getItem(key)

    if (val === undefined)
        return {};
    else
        return JSON.parse(val);
}

function setLocalStorage(key, val = {}) {
    if (_.isEmpty(val)) {
        localStorage.removeItem(key)
    } else {
        localStorage.setItem(key, JSON.stringify(val))
    }
}


function mergeLocalStorage(key, val) {
    const val0 = getLocalStorage(key)
    const merge = _.merge(val0, val)

    setLocalStorage(key, merge)
}

const windowConfig = {
    editor: {
        name: 'editor',
        //icon: './svg/editor.svg',
        //defaultText: 'Om̐ namaḥ śivāya',
        text: {ops: [{insert: 'Om̐ namaḥ śivāya'}]}, // It has to be a Delta
        fontFamily: 'Noto Sans',
        fontSize: 16
    },
    transliteration: {
        name: 'transliteration',
        //icon: './svg/transliteration_path.svg',
        fontFamily: 'Baloo 2',
        fontSize: 16,
        inScheme: 'iast',
        outScheme: 'deva'
    }
}

const fonts = [
  { value: 'Noto Sans', label: 'Noto Sans' },
  { value: 'Noto Serif', label: 'Noto Serif' },
  { value: 'Andika', label: 'Andika' },
  { value: 'Gentium Plus', label: 'Gentium Plus' },
  { value: 'Unifont', label: 'Unifont' },
  { value: 'Chandas', label: 'Chandas' },
  { value: 'Uttara', label: 'Uttara' },
  { value: 'Sanskrit 2003', label: 'Sanskrit 2003'},
  { value: 'Tiro Devanagari Sanskrit', label: 'Tiro Devanagari Sanskrit' },
  { value: 'Baloo 2', label: 'Baloo 2' },
  { value: 'Yatra One', label: 'Yatra One' }
]

const keys_rotation_iast = [
  ['a', 'ā'],
  ['i', 'ī'],
  ['u', 'ū'],
  ['r', 'ṛ', 'ṝ'],
  ['l', 'ḷ', 'ḹ'],
  ['m', 'ṁ', 'ṃ', 'm̐'],
  ['h', 'ḥ'],
  ['n', 'ṅ', 'ñ', 'ṇ'],
  ['t', 'ṭ'],
  ['d', 'ḍ'],
  ['s', 'ś', 'ṣ']
]

const diacritics = ['\u0304', '\u0323', '\u0307', '\u0303', '\u0310']

const icons = {
    fold: `
<svg height='30px' width='30px' viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg"
    stroke-linecap="round" stroke-linejoin="round"
    fill='#888888' stroke='#888888' stroke-width='5'>
<rect x='5' y='40' width='90' height='20' rx='5' fill-opacity='0.3'/>
<path d='M 49,5 l 0,17 l -8,0 l 9,9 l 9,-9 l -8,0 l 0,-17 z' /> 
<path d='M 49,95 l 0,-17 l -8,0 l 9,-9 l 9,9 l -8,0 l 0,17 z' /> 
</svg>
`,
    unfold: `
<svg height='30px' width='30px' viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg"
    stroke-linecap="round" stroke-linejoin="round"
    fill='#888888' stroke='#888888' stroke-width='5'>
<rect x='5' y='10' width='90' height='80' rx='5' fill-opacity='0.3'/>
<path d='M 49,50 l 0,-20 l -8,0 l 9,-9 l 9,9 l -8,0 l 0,20 z' /> 
<path d='M 49,50 l 0,20 l -8,0 l 9,9 l 9,-9 l -8,0 l 0,-20 z' />      
</svg>    
`,
    windowSettings: `
<svg height='30px' width='30px' viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg"
    stroke-linecap="round" stroke-linejoin="round"
    fill='#888888' stroke='#888888' stroke-width='5'>
<rect x='5' y='10' width='90' height='80' rx='5' fill-opacity='0.3'/>
<path fill-rule='evenodd' stroke='none' transform='translate(50,50)scale(1,-1)scale(0.9)'
d="M -0.001 29.999781 C -1.047875 29.999781 -2.09475 29.945094 -2.141625 29.941187 C -2.692406 29.882594 -3.211938 29.394312 -3.301781 28.851344 L -4.555688 21.449 C -4.649438 20.902125 -5.161156 20.363062 -5.700219 20.238062 C -6.391625 20.077906 -8.008813 19.488062 -8.641625 19.163844 C -9.133813 18.913844 -9.876 18.999781 -10.293969 19.359156 L -16.012719 24.222437 C -16.434594 24.581812 -17.145531 24.620875 -17.606469 24.312281 C -17.641625 24.284937 -18.481469 23.656031 -18.516625 23.624781 C -18.942406 23.269312 -19.626 22.695094 -20.051781 22.339625 C -20.086938 22.308375 -20.852563 21.593531 -20.887719 21.558375 C -21.270531 21.163844 -21.352563 20.452906 -21.075219 19.976344 L -17.278344 13.499781 C -16.997094 13.023219 -17.040063 12.281031 -17.372094 11.839625 C -17.801781 11.269312 -18.661156 9.781031 -18.9385 9.124781 C -19.15725 8.616969 -19.778344 8.206812 -20.329125 8.210719 L -27.836938 8.2615 C -28.391625 8.265406 -28.961938 7.839625 -29.114281 7.308375 C -29.126 7.2615 -29.364281 6.238062 -29.372094 6.195094 C -29.465844 5.652125 -29.622094 4.769312 -29.71975 4.226344 C -29.727563 4.179469 -29.852563 3.1365 -29.856469 3.089625 C -29.895531 2.538844 -29.504906 1.941187 -28.985375 1.757594 L -21.915063 -0.761938 C -21.391625 -0.949438 -20.946313 -1.547094 -20.918969 -2.097875 C -20.883813 -2.808813 -20.583031 -4.504125 -20.376 -5.183813 C -20.211938 -5.711156 -20.426781 -6.426 -20.852563 -6.777563 L -26.637719 -11.566625 C -27.0635 -11.918188 -27.223656 -12.609594 -27.001 -13.117406 C -26.981469 -13.156469 -26.504906 -14.093969 -26.481469 -14.133031 C -26.204125 -14.6135 -25.758813 -15.386938 -25.481469 -15.867406 C -25.458031 -15.906469 -24.887719 -16.785375 -24.860375 -16.824438 C -24.53225 -17.26975 -23.852563 -17.476781 -23.333031 -17.285375 L -16.297875 -14.672094 C -15.778344 -14.476781 -15.051781 -14.648656 -14.676781 -15.054906 C -14.192406 -15.574438 -12.872094 -16.679906 -12.278344 -17.066625 C -11.8135 -17.367406 -11.516625 -18.051 -11.618188 -18.593969 L -12.96975 -25.980688 C -13.071313 -26.523656 -12.747094 -27.160375 -12.251 -27.402563 C -12.211938 -27.422094 -11.243188 -27.83225 -11.200219 -27.847875 C -10.680688 -28.039281 -9.840844 -28.343969 -9.321313 -28.531469 C -9.278344 -28.551 -8.274438 -28.855688 -8.227563 -28.867406 C -7.692406 -29.000219 -7.036156 -28.718969 -6.762719 -28.2385 L -3.051781 -21.715063 C -2.78225 -21.234594 -2.114281 -20.898656 -1.567406 -20.965063 C -0.860375 -21.051 0.858375 -21.051 1.565406 -20.965063 C 2.116187 -20.898656 2.78025 -21.234594 3.053687 -21.715063 L 6.764625 -28.2385 C 7.038062 -28.718969 7.690406 -29.000219 8.229469 -28.867406 C 8.272437 -28.855688 9.276344 -28.551 9.319312 -28.531469 C 9.838844 -28.343969 10.682594 -28.039281 11.202125 -27.847875 C 11.245094 -27.83225 12.209937 -27.422094 12.252906 -27.402563 C 12.749 -27.160375 13.069312 -26.523656 12.971656 -25.980688 L 11.616187 -18.593969 C 11.518531 -18.051 11.8115 -17.367406 12.276344 -17.066625 C 12.874 -16.679906 14.190406 -15.574438 14.674781 -15.054906 C 15.053687 -14.648656 15.78025 -14.476781 16.295875 -14.672094 L 23.334937 -17.285375 C 23.850562 -17.476781 24.534156 -17.26975 24.858375 -16.824438 C 24.885719 -16.785375 25.459937 -15.906469 25.479469 -15.867406 C 25.756812 -15.386938 26.206031 -14.6135 26.479469 -14.133031 C 26.502906 -14.093969 26.979469 -13.156469 26.999 -13.117406 C 27.225562 -12.609594 27.0615 -11.918188 26.635719 -11.566625 L 20.854469 -6.777563 C 20.428687 -6.426 20.213844 -5.711156 20.374 -5.183813 C 20.584937 -4.504125 20.881812 -2.808813 20.920875 -2.097875 C 20.948219 -1.547094 21.393531 -0.949438 21.913062 -0.761938 L 28.983375 1.757594 C 29.506812 1.941187 29.897437 2.538844 29.858375 3.089625 C 29.854469 3.1365 29.725562 4.179469 29.71775 4.226344 C 29.624 4.769312 29.46775 5.652125 29.370094 6.195094 C 29.362281 6.238062 29.127906 7.2615 29.112281 7.308375 C 28.959937 7.839625 28.389625 8.265406 27.838844 8.2615 L 20.331031 8.210719 C 19.78025 8.206812 19.15525 8.616969 18.940406 9.124781 C 18.663062 9.781031 17.803687 11.269312 17.374 11.839625 C 17.041969 12.281031 16.999 13.023219 17.276344 13.499781 L 21.073219 19.976344 C 21.354469 20.452906 21.268531 21.163844 20.885719 21.558375 C 20.854469 21.593531 20.084937 22.308375 20.049781 22.339625 C 19.627906 22.695094 18.940406 23.269312 18.518531 23.624781 C 18.483375 23.656031 17.643531 24.284937 17.604469 24.312281 C 17.147437 24.620875 16.4365 24.581812 16.014625 24.222437 L 10.295875 19.359156 C 9.874 18.999781 9.135719 18.913844 8.643531 19.163844 C 8.006812 19.488062 6.393531 20.077906 5.698219 20.238062 C 5.159156 20.363062 4.647437 20.902125 4.557594 21.449 L 3.303687 28.851344 C 3.209937 29.394312 2.690406 29.882594 2.139625 29.941187 C 2.096656 29.945094 1.045875 29.999781 -0.001 29.999781 M 9.999 -0.00021875 C 9.999 5.523219 5.522437 9.999781 -0.001 9.999781 C -5.524438 9.999781 -10.001 5.523219 -10.001 -0.00021875 C -10.001 -5.523656 -5.524438 -10.000219 -0.001 -10.000219 C 5.522437 -10.000219 9.999 -5.523656 9.999 -0.00021875 Z M 9.999 -0.00021875 " />
</svg>       
`,
    info: `
<svg height='30px' width='30px' viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg"
    stroke-linecap="round" stroke-linejoin="round"
    fill='#888888' stroke='#888888' stroke-width='5'>
<circle cx='50' cy='50' r='45' fill-opacity='0.3' />
<path d="M 63.52 84.52 62.49 85.72 Q 61.12 84.69 59.13 83.15 57.19 81.61 56.11 80.76 55.02 79.96 53.43 78.82 51.89 77.68 50.98 77.11 50.06 76.6 48.81 75.97 q -1.2 -0.63 -2.05 -0.8 -0.85 -0.11 -1.88 -0.17 -0.97 0 -1.82 0.34 -0.85 0.4 -1.71 1.08 -1.54 1.2 -1.77 2.85 -0.17 1.65 0.74 2.79 0.91 1.14 2.34 1.71 1.48 0.63 3.31 -0.28 l 2.85 -1.37 3.53 4.22 q -2.28 1.37 -5.24 2.34 -2.91 0.97 -3.93 0.68 -1.94 -0.4 -8.32 -7.07 -2.79 -3.36 -0.06 -7.18 2.74 -3.82 7.58 -4.84 -9.12 -7.01 -9.23 -11.63 -0.06 -2.96 5.42 -7.12 -2.28 -2.05 -3.76 -3.65 -1.03 -1.48 -0.68 -3.65 0.34 -2.17 1.77 -4.1 1.48 -2 2.96 -2.05 L 49.32 37.44 V 34.19 H 29.14 v -5.47 h 32.49 v 5.47 H 55.65 v 8.09 H 43.05 q -2.22 0 -3.48 1.48 -1.25 1.48 -1.03 3.42 0.23 1.88 1.94 2.96 5.99 -3.88 8.66 -3.76 2.05 0.06 6.27 4.28 4.28 4.22 4.33 5.47 0.11 2.68 -2.11 5.13 -2.22 2.39 -4.28 3.19 l -4.16 -4.28 q 2.74 -1.2 4.28 -3.42 1.54 -2.22 0.06 -4.05 -0.8 -0.8 -2.34 -0.74 -1.54 0 -3.48 0.97 -1.94 0.97 -3.65 2.28 -1.71 1.25 -2.85 2.96 -1.14 1.65 -1.08 3.13 0.17 4.16 7.7 9.8 0.68 0.46 3.08 2.17 l 0.06 0.06 q 5.59 4.28 12.54 11.17 z m -21.94 -66.58 1.43 -1.43 q 0.63 0.63 1.65 1.6 1.03 0.91 3.13 2.51 2.11 1.54 3.08 1.54 1.6 0 3.93 -1.54 2.34 -1.6 3.88 -3.13 l 1.6 -1.6 3.36 3.53 q -0.23 0.28 -0.63 0.74 -0.46 0.4 -1.82 1.48 -1.37 1.08 -2.68 1.94 -1.37 0.8 -3.25 1.48 -1.94 0.68 -3.71 0.68 -1.6 0 -4.05 -1.94 -2.51 -2 -4.22 -3.93 z m 10.32 0.74 q -3.08 -1.43 -4.56 -4.45 0.11 -0.97 1.82 -2.45 1.65 -1.54 2.62 -1.77 3.13 1.37 4.5 4.28 -0.91 2.56 -4.39 4.39 z"
    stroke-width='1' />
</svg>
`,
    search: `
<svg height='30px' width='30px' viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg"
    stroke-linecap="round" stroke-linejoin="round"
    fill='#888888' stroke='#888888' stroke-width='5'>
<circle cx='40' cy='40' r='20' fill-opacity=0.3 />
<path d='M 55,55 l 25,25' stroke-width='6' /> 
</svg>
    `
}

class Okno {
    constructor(sel, config) {
        this.container = d3.select(sel)

        this.toolbar = this.container
            .append('div').classed('toolbar', true)
        
        this.editor = this.container
            .append('div').classed('editor', true)
            .style('font-family', `"${config.fontFamily}"`)
            .style('font-size', `${config.fontSize}px`)

        this.initiateToolbar(config)
    }

    initiateToolbar(config) {

        // Label
        /*
        this.toolbar
            .append('img').classed('label', true)
            .attr('src', config.icon)
        */

        // Controls

        const controls = this.toolbar
            .append('span').classed('controls', true)
            .classed('window-controls', true)
        
        controls
            .append('button').classed('settings', true)
            .attr('aria-label', 'Settings')
            .classed('label', true)
            .html(icons.windowSettings)    

        controls
            .append('button').classed('fold', true)
            .attr('aria-label', 'Fold')
            .classed('label', true)
            .html(icons.fold)
        
        controls
            .append('button').classed('unfold', true)
            .attr('aria-label', 'Unfold')
            .classed('label', true)
            .html(icons.unfold)


        // The logic of controls

        this.toolbar.select('.fold')
            .on('click', () => {
                const thisInd = split.panes.indexOf(this.container.node())
                const minSize = split.options.minSize
                const newSizes = Array(split.panes.length).fill(window.innerHeight)
                
                newSizes[thisInd] = minSize
                split.setSizes(newSizes)
            })
        
        this.toolbar.select('.unfold')
            .on('click', () => {
                const newSizes = Array(split.panes.length).fill(window.innerHeight)
                
                split.setSizes(newSizes)
            })
        
        new ResizeObserver(this.foldUnfold).observe(this.container.node())


        // Window settings modal

        const windowSettings = this.container
            .append('div').classed('window-settings-modal', true)
                .classed('modal', true)
                .append('div').classed('window-settings', true)
                .classed('modal-content', true)

        windowSettings
            .append('label').attr('for', 'window-font-family')
            .text('Font family:')
        
        windowSettings
            .append('select').attr('id', 'window-font-family')

        windowSettings
            .append('label').attr('for', 'window-font-size')
            .text('Font size:')
        
        windowSettings
            .append('input').attr('id', 'window-font-size')
            .attr('type', 'number')
            .attr('value', config.fontSize)

        
        // Window settings logic

        this.toolbar.select('.settings')
            .on('click', () =>
                this.container.select('.window-settings-modal')
                .style('display', 'block')
                .transition(1200)
                .style('opacity', 1)
            )

        this.container.select('.window-settings-modal')
            .on('click', (event) => {
                if (event.target == this.container.select('.window-settings-modal').node())
                    this.container.select('.window-settings-modal')
                    .transition(1200)
                    .style('opacity', 0)
                    .transition(0)
                    .style('display', 'none')
            })
        
        this.container.select('#window-font-family')
            .on('change', (e) => {
                this.editor.style('font-family', `"${e.target.value}"`)
                mergeLocalStorage(config.name, { fontFamily: e.target.value })
            })
            .selectAll('option')
                .data(fonts)
                .enter().append('option')
                    .attr('value', d => d.value)
                    .text(d => d.label)
                        .filter(`[value="${config.fontFamily}"]`)
                        .attr('selected', true)

        this.container.select('#window-font-size')
            .on('change', (e) => {
                this.editor.style('font-size', `${e.target.value}px`)
                mergeLocalStorage(config.name, { fontSize: e.target.value })

            })

        if (config.name === 'transliteration')
            this.initiateTransliteration(config)

        if (config.name === 'editor')
            this.initiateEditor(config)
    }

    initiateEditor(config) {
        // Toolbar

        // Formats
        const formatControls = this.toolbar
            .insert('span', '.window-controls').classed('controls', true)
            .classed('format-controls', true)
        
        formatControls
            .append('button').classed('ql-bold', true)
            .text('B')
        formatControls
            .append('button').classed('ql-italic', true)
            .text('I')

        formatControls
            .append('button').classed('ql-underline', true)
            .text('U')
        
        formatControls
            .append('button').classed('ql-strike', true)
            .text('S')


        // Search
        this.toolbar
            .insert('span', '.window-controls').classed('controls', true)
            .classed('search', true)
            .append('button')
            .attr('aria-label', 'Fold')
            .classed('label', true)
            .html(icons.search)

        const searchToolbar = this.container
            .insert('div', '.editor')
            .classed('search-toolbar', true)
            .classed('controls', true)

        const searchInp = searchToolbar.append('span')

        searchInp.append('label')
            .attr('for', 'search-inp')
            .text('search:')

        searchInp.append('input')
            .attr('type', 'text')
            .attr('id', 'search-inp')
        
        const replaceInp = searchToolbar.append('span')

        replaceInp.append('label')
            .attr('for', 'replace-inp')
            .text('replace:')

        replaceInp.append('input')
            .attr('type', 'text')
            .attr('id', 'replace-inp')

        /*
        this.toolbar
            .insert('span', '.window-controls').classed('controls', true)
            .classed('search', true)
            .append('input')
            .attr('type', 'text')
            .on('input', (e) => {
                // FIXME: test regular expressions
                // FIXME: reset highlights properly
                // TODO: scroll from one search result to the next
                // TODO: input method in the search
                this.quill.formatText(
                    0, this.quill.getLength(),
                    'found', false
                )
                if (e.srcElement.value.length === 0)
                    return;

                var regexp = new RegExp(e.srcElement.value, 'gd')
                var text = this.quill.getText()

                let m
                while ((m = regexp.exec(text))) {
                    console.log(m)
                    
                    this.quill.formatText(
                        m.index, m.indices[0][1] - m.indices[0][0],
                        'found', true)
                }
            })
        */
        // Editor

        //this.editor.text(config.text)


        // Input method
        const bindings = {
            rotateDiacritics: {
                key: 'Enter', shiftKey: true, collapsed: true,
                handler: function(range, context) {
                    var prefix = context.prefix.split('')
                    var offset = range.index
                    var char = ''

                    do {
                        char = prefix.pop() + char
                        if (!diacritics.includes(char)) break;
                        offset--
                    } while (prefix.length > 0)
                    
                    const isUpperCase = char.toUpperCase() === char
                    char = char.toLowerCase()
                    
                    if (!keys_rotation_iast.flat().includes(char)) return;


                    const this_rotation = keys_rotation_iast.filter(x => x.includes(char))[0]
                    const pos_in_rotation = this_rotation.indexOf(char)
                    const subst = this_rotation[(pos_in_rotation + 1) % this_rotation.length]

                    const format = this.quill.getFormat(offset - 1)

                    this.quill.deleteText(offset - 1, range.index - offset + 1)
                    this.quill.insertText(offset - 1, isUpperCase ? subst.toUpperCase() : subst, format)
                }             
            },
            transliterateInPlace: {
                key: 'Enter', ctrlKey: true, collapsed: false,
                handler: function(range, context) {
                    const delta = this.quill.getContents(range.index, range.length)
                    const replace = engine.transliterateDelta(delta, this.quill, false)
                    this.quill.updateContents(
                        new Delta()
                            .retain(range.index)
                            .delete(range.length)
                            .concat(replace)
                    )
                }
            }            
        }


        // Quill
        
        this.quill = new Quill(
            this.editor.node(), {
                modules: {
                    toolbar: this.toolbar.node(),
                    keyboard: { bindings: bindings }
                }
            })
        
        this.quill.setContents(config.text.ops)

    }

    initiateTransliteration(config) {
        // Toolbar

        const translitInputs = this.toolbar
            .insert('span', '.controls')
            .classed('controls', true)
            .classed('transliteration-controls', true)
        const inInput = translitInputs.append('span')
        const outInput = translitInputs.append('span')

        inInput.append('label').attr('for', 'in-scheme')
            .text('from:')
        
        inInput.append('select').attr('id', 'in-scheme')
            .on('change', () => {
                engine.update().transliterateDelta()
                mergeLocalStorage(config.name, { inScheme: e.target.value})
            })
            .selectAll('option')
            .data(schemeList)
            .enter().append('option')
                .attr('value', d => d.value)
                .text(d => d.label)
                .filter(`[value="${config.inScheme}"]`)
                    .attr('selected', 'selected')

        outInput.append('label').attr('for', 'out-scheme')
            .text('to:')

        outInput.append('select').attr('id', 'out-scheme')
            .on('change', (e) => {
                engine.update().transliterateDelta()
                mergeLocalStorage(config.name, { outScheme: e.target.value})
            })
            .selectAll('option')
            .data(schemeList)
            .enter().append('option')
                .attr('value', d => d.value)
                .text(d => d.label)
                .filter(`[value="${config.outScheme}"]`)
                    .attr('selected', 'selected')

        // Editor
        // Quill

        this.quill = new Quill(this.editor.node())
        this.quill.disable()
    }

    foldUnfold(entries) {
        for (const entry of entries) {
            const dom = entry.target
            if (dom.offsetHeight > split.options.minSize) {
                dom.querySelector('.fold').style.display = 'block'
                dom.querySelector('.unfold').style.display = 'none'
            } else {
                dom.querySelector('.fold').style.display = 'none'
                dom.querySelector('.unfold').style.display = 'block'
            }
        }
    }
}

// Split view
const split = new HcgSplitPane('#split', {
    direction: 'vertical',
    sizes: [50, 50],
    minSize: 42,
    sizeUnit: 'pixel'
})


// Two main windows
const editor = new Okno(
    '.editor-window', 
    _.merge(
        windowConfig.editor, 
        getLocalStorage('editor')
    )
)
const translit = new Okno(
    '.transliteration-window', 
    _.merge(
        windowConfig.transliteration, 
        getLocalStorage('transliteration')
    )
)

// Transliteration mechanism
engine.initiate(editor.quill, translit.quill).update().transliterateDelta()

editor.quill.on('text-change', () => {
    engine.transliterateDelta()
    setLocalStorage('editor', {text: editor.quill.getContents()})
})

editor.quill.container.addEventListener('compositionupdate', (event) => {
    const delta = editor.quill.getContents()

    const deltaAdd = new Delta()
        .retain(editor.quill.getSelection().index)
        .insert(event.data)
        
    engine.transliterateDelta(delta.compose(deltaAdd))
})

// There will be functionality for synchroneous highlighting of words
// in the editor and in the transliterated text 
//editor.quill.on('selection-change', (range, oldRange, source) => {
//    console.log(range, oldRange, source)
//    console.log(editor.quill.getLeaf(range.index))
//})


// Info icon and modal

d3.select('body')
    .append('button').classed('info-icon', true)
    .append('div').classed('label', true)
    .on('click', () =>
        d3.select('.info-modal')
        .style('display', 'block')
        .transition(1200)
        .style('opacity', '1')
    )            
    .html(icons.info)

d3.select('body')
    .append('div').classed('info-modal', true)
    .classed('modal', true)
    .on('click', (event) => {
        if (event.target == d3.select('.info-modal').node())
            d3.select('.info-modal')
            .transition(1200)
            .style('opacity', 0)
            .transition(0)
            .style('display', 'none')
    })
    .append('div').classed('info', true)
    .classed('modal-content', true)
    .html(
        `
        <p style="text-align: center; font-style: italic;opacity:0.7;">
        This work is inspired by and dedicated to <a href="https://www.sanskrit-trikashaivism.com/en/english-home/100">Guru Gabriel Pradīpaka</a>
        </p>
        <h1>Svacchanda</h1>
        <h2>
        Transliteration of Sanskrit
        </h2>
        <p>
        Type and edit your text in the top section of the app.
        The text is automatically transliterated in the bottom section.
        Text enclosed in square brackets is not transliterated.
        <p>
        <p>
        Following shortcuts are available in the editor:
        <ul>
        <li>SHIFT-ENTER to add diacritical marks to a letter, for example: s -> ṣ -> ś.</li>
        <li>CTRL-ENTER to transliterate selected text in place.</li>
        </ul>
        </p>
        <p>
        The current app settings and text are stored 
        in your browser's local storage for future sessions.
        <b>However, be advised not to rely exclusively on local storage for storing your work.</b>
        </p>
        <p>
        <a href="#" onclick="localStorage.clear();window.location.reload();">Click here to clear local storage and revert to the default app settings.</a>
        </p>
        <p>
        Bug reports are welcome on <a href="https://github.com/IvanVoronin/Svacchanda">the app's GitHub page</a> or in private communication.
        </p>
        <p style='text-align:right;font-style:italic;'>
        Ivan Nandī (Voronin)<br/>
        December 2026
        <br/>
        License: GNU General Public License, v.3
        </p>
        `
    )
   
    
// Close all modals on escape
document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape')
        d3.selectAll('.modal')
        .transition(1200)
        .style('opacity', 0)
        .transition(0)
        .style('display', 'none')
})

// Debugging
window.editor = editor
window.translit = translit
window.engine = engine
window.split = split
window.getLocalStorage = getLocalStorage
