/*
Svacchanda -- Transliterator

License: GPL-3

Ivan Nandī (Voronin), 2026
*/

class SkLttr {
  constructor(full, short, type) {
    this.f = full;
    this.s = short;
    this.t = type
  }
  toString() {
    return `SkLttr ${this.f}`
  }
  allForms() {
    return [this.s, this.f]
  }
  includes(a) {
    return this.allForms().includes(a)
  }
}

function vowel(full, short) { return new SkLttr(full, short, 'v') }

function cons(full) { return new SkLttr(full, full + '्', 'c') }

function other(full) { return new SkLttr(full, '', 'o') }

function isSkLttr(val) { return val instanceof SkLttr }

const matchTable = ([
    //    deva    hk  itr velt iast IAST  slp, ipa, iast-c
    [vowel('अ', ''),  "a", "a", "a", "a", "a", "ɐ", "а"],
    [vowel('आ', 'ा'), "A", ["aa", "A"], "aa", "ā", "A", "ɑː", "а̄"],
    [vowel('इ', 'ि'), "i", "i", "i", "i", "i", "i", "и"],
    [vowel('ई', 'ी'), "I", ["ii", "I"], "ii", "ī", "I", "iː", "ӣ"],
    [vowel('उ', 'ु'), "u", "u", "u", "u", "u", "u", "у"],
    [vowel('ऊ', 'ू'), "U", ["uu", "U"], "uu", "ū", "U", "uː", "ӯ"],
    [vowel('ऋ', 'ृ'), "R", ["RRi", "R^i"], ".r", "ṛ", "f", "ɻ", "р̣"],
    [vowel('ॠ', 'ॄ'), "RR", ["RRI", "R^I"], ".rr", "ṝ", "F", "ɻː", "р̣̄"],
    [vowel('ऌ', 'ॢ'), "lR", ["LLi", "L^i"], ".l", "ḷ", "x", "ɭ", "л̣"],
    [vowel('ॡ', 'ॣ'), "lRR", ["LLI", "L^I"], ".ll", "ḹ", "X", "ɭː", "л̣̄"],
    [vowel('ए', 'े'), "e", "e", "e", "e", "e", "eː", "е"],
    [vowel('ऐ', 'ै'), "ai", "ai", "ai", "ai", "E", "əi", "аи"],
    [vowel('ओ', 'ो'), "o", "o", "o", "o", "o", "oː", "о"],
    [vowel('औ', 'ौ'), "au", "au", "au", "au", "O", "əu", "ау"],
    [other('ं'), "M", "M", ".m", ["ṁ", "ṃ"], "M", "[anusvara]", "м̇"],
    [other('ः'), "H", "H", ".h", "ḥ", "H", "[visarga]", "х̣"],
    [other("ँ"), "Z", [".N", ".m"], "~m", "m̐", "~", "[candrabindu]", "м̐"],
    [other("ऽ"), "'", "'", "'", "'", "'", "[elided a]", "'"],
    [other("।"), ".", "|", "|", "|", "|", "", "|"],
    [other("॥"), "..", "||", "||", "||", "||", "", "||"],
    [other("०"), "0", "0", "0", "0", "0", "0", "0"],
    [other("१"), "1", "1", "1", "1", "1", "1", "1"],
    [other("२"), "2", "2", "2", "2", "2", "2", "2"],
    [other("३"), "3", "3", "3", "3", "3", "3", "3"],
    [other("४"), "4", "4", "4", "4", "4", "4", "4"],
    [other("५"), "5", "5", "5", "5", "5", "5", "5"],
    [other("६"), "6", "6", "6", "6", "6", "6", "6"],
    [other("७"), "7", "7", "7", "7", "7", "7", "7"],
    [other("८"), "8", "8", "8", "8", "8", "8", "8"],
    [other("९"), "9", "9", "9", "9", "9", "9", "9"],
    [cons("क"), "k", "k", "k", "k", "k", "k", "к"],
    [cons("ख"), "kh", "kh", "kh", "kh", "K", "kʰ", "кх"],
    [cons("ग"), "g", "g", "g", "g", "g", "g", "г"],
    [cons("घ"), "gh", "gh", "gh", "gh", "G", "gʱ", "гх"],
    [cons("ङ"), "G", ["~N", "N^"], "\"n", "ṅ", "N", "ŋ", "н̇"],
    [cons("च"), "c", "ch", "c", "c", "c", "c", "ч"],
    [cons("छ"), "ch", "Ch", "ch", "ch", "C", "cʰ", "чх"],
    [cons("ज"), "j", "j", "j", "j", "j", "ɟ", "дж"],
    [cons("झ"), "jh", "jh", "jh", "jh", "J", "ɟʱ", "джх"],
    [cons("ञ"), "J", ["~n", "JN"], "~n", "ñ", "Y", "ɲ", "н̃"],
    [cons("ट"), "T", "T", ".t", "ṭ", "w", "ʈ", "т̣"],
    [cons("ठ"), "Th", "Th", ".th", "ṭh", "W", "ʈʰ", "т̣х"],
    [cons("ड"), "D", "D", ".d", "ḍ", "q", "ɖ", "д̣"],
    [cons("ढ"), "Dh", "Dh", ".dh", "ḍh", "Q", "ɖʱ", "д̣х"],
    [cons("ण"), "N", "N", ".n", "ṇ", "R", "ɳ", "н̣"],
    [cons("त"), "t", "t", "t", "t", "t", "t̪", "т"],
    [cons("थ"), "th", "th", "th", "th", "T", "t̪ʰ", "тх"],
    [cons("द"), "d", "d", "d", "d", "d", "d̪", "д"],
    [cons("ध"), "dh", "dh", "dh", "dh", "D", "d̪ʱ", "дх"],
    [cons("न"), "n", "n", "n", "n", "n", "n̪", "н"],
    [cons("प"), "p", "p", "p", "p", "p", "p", "п"],
    [cons("फ"), "ph", "ph", "ph", "ph", "P", "pʰ", "пх"],
    [cons("ब"), "b", "b", "b", "b", "b", "b", "б"],
    [cons("भ"), "bh", "bh", "bh", "bh", "B", "bʱ", "бх"],
    [cons("म"), "m", "m", "m", "m", "m", "m", "м"],
    [cons("य"), "y", "y", "y", "y", "y", "j", "й"],
    [cons("र"), "r", "r", "r", "r", "r", "r", "р"],
    [cons("ल"), "l", "l", "l", "l", "l", "l", "л"],
    [cons("ळ"), "L", "L", "L", "ḻ", "L", "ɭ", "л"],
    [cons("व"), "v", ["v", "w"], "v", ["v", "V"], "v", "ʋ", "в"],
    [cons("श"), "z", "sh", "\"s", "ś", "S", "ɕ", "щ"],
    [cons("ष"), "S", "Sh", ".s", "ṣ", "z", "ʂ", "ш̣"],
    [cons("स"), "s", "s", "s", "s", "s", "s̪", "с"],
    [cons("ह"), "h", "h", "h", "h", "h", "ɦ", "х"],
    [other("ॐ"), "oZ", "o.N", "o~m", "om̐", "o~", "o[candrabindu]", "ом̐"],
    [other("ऽ"),  "'", ".a", ".a",["'", "’"], "'", "", "'"]
])





export const schemeList = [
    { value: "deva", label: "Devanāgarī" },
    { value: "harvardkyoto", label: "Harvard-Kyoto" },
    { value: "itrans", label: "ITRANS" },
    { value: "velthuis", label: "Velthuis" },
    { value: "iast", label: "IAST" },
    { value: "slp", label: "SLP" },
    { value: "ipa", label: "IPA"},
    { value: "iast-c", label: "IAST-C"}
]

export var engine = {
    editorQuill: undefined,
    translitQuill: undefined,

    inScheme: undefined,
    outScheme: undefined,
    
    inTable: undefined,
    outTable: undefined,
    
    escape: [['<', '>'], ['[', ']']],

    regex: undefined,
    dict: undefined,

    initiate: function(editorQuill, translitQuill) {
        this.editorQuill = editorQuill
        this.translitQuill = translitQuill
        return this
    },

    update: function() {
        this.inScheme = d3.select('#in-scheme').node().value
        this.outScheme = d3.select('#out-scheme').node().value
        this.inTable = matchTable
            .map(x => 
                x[schemeList.map(x => x.value).indexOf(
                    this.inScheme
                )]
            )

        this.outTable = matchTable
            .map(x => 
                x[schemeList.map(x => x.value).indexOf(
                    this.outScheme
                )]
            )
        
        this.makeRegex()
        
        this.dict = new Object()

        return this
    },

    transliterateDelta: function(delta, quill, setContents = true) {
        // By default delta is the current contents of editorQuill
        // and the quill is translitQuill
        if (delta === undefined)
            delta = this.editorQuill.getContents()
        
        if (quill === undefined)
            quill = this.translitQuill

        delta.forEach(op => {
            if (typeof op.insert === 'string')
                op.insert = this.transliterate(op.insert)
        })

        if (setContents) {
            quill.setContents(delta)
        }

        return delta
    },

    transliterate: function(text) {
        if (this.inScheme === this.outScheme)
            return text;

        const escapeLeft = this.escape.map(x => x[0])
        const escapeRegex = new RegExp(
            `(${this.escape
                .map(x => `\\${x[0]}.*\\${x[1]}`)
                .reduce((acc, val) => acc + '|' + val)})`,
            'gmi'
        )
 
        // Split into words
        const words = text.split(escapeRegex)
                .map(s => escapeLeft.includes(s[0]) ? s : s.split(/(\s+)/gmi))
                .reduce((arr, el) => { return arr.concat(el) }, [])
                .filter(Boolean)

        // Select unique words
        const uniqueWords = words.filter((v, i, a) =>
            !(/\s+/.test(v)) && !(escapeLeft.includes(v[0])) && a.indexOf(v) === i
        )

        uniqueWords.map(w => {
            if (!(escapeLeft.includes(w[0]) || this.dict[w])) 
                this.dict[w] = this.transliterateWord(w)
        })
            
        Object.keys(this.dict)
            .map(k => {
                if (! uniqueWords.includes(k)) delete this.dict[k]
            })
                
        return words
            .map(w => this.dict[w] ? this.dict[w] : w)
            .join('')

    },

    transliterateWord: function (text) {
        // It transliterate everything 
        // TODO: Make it in one run but with promises?
        return text
            // Split the input string into 'letters' according to regex
            .split(this.regex)
            .filter(Boolean) // Way to filter out empty strings
            // First run: Identify the letters in the correspondence table and find the matches
            .map((v, i, arr) => {
                // Locate the letter in the correspondence table
                const ind = this.inTable.findIndex(letter => {
                    const l = isSkLttr(letter) ? letter.allForms() : letter
                    // Convert to lower case (but may be exceptions) e.g. iast -> iast-c
                    return (this.inScheme === 'iast' || this.inScheme === 'iast-c') ? [].concat(l).includes(v.toLowerCase()) : [].concat(l).includes(v)
                })
                // If the letter is not in the correspindence table, return as it is
                if (ind < 0) return v

                // Identify the matching letter
                const vIn = this.inTable[ind]
                const vOut = [].concat(this.outTable[ind])[0] // If there are two variants, use the first one

                // If I transliterate Devanagari to something else,
                // and this is a full consonant, check if I need to add 'a'
                if (isSkLttr(vIn) && vIn.t === 'c' && v === vIn.f) {
                    const ind2 = this.inTable.findIndex(letter => letter.includes(arr[i + 1]))
                    if (! (ind2 >= 0 && this.inTable[ind2].t === 'v'))
                        return vOut + this.outTable[0]
                }
                
                return vOut
            })
            // Second run: if the output scheme is Devanagari, look around the letter to
            // decide whether this is a 'full' or 'short' form
            .map((v, i, arr) => {
                if (! (isSkLttr(v)))
                    return v

                switch (v.t) {
                    case "v":
                        if (isSkLttr(arr[i - 1]) && arr[i - 1].t === 'c')
                            return v.s
                                else return v.f
                    case "c":
                        if (!(isSkLttr(arr[i + 1]) && arr[i + 1].t === 'v'))
                            return v.s
                                else return v.f
                    default:
                        return v.f
                }
            })
            .filter(Boolean)
            .join('')
        },

    makeRegex: function() {
        const escapeRegex = this.escape
            .map(x => `\\${x[0]}.*\\${x[1]}`)
            .reduce((acc, val) => acc + '|' + val)

        const inLetters = this.inTable
            .map(x => isSkLttr(x) ? x.allForms() : x)
            .reduce((all, el) => {return all.concat(el)}, [])
            .filter((v, i, arr) => !(v === '') && arr.indexOf(v) === i)
         .sort((a, b) => b.length - a.length)
         .map((l => l.replace(/(\^|\~|\.|\||\\|\[|\])/g, '\\$1')))

        this.regex = new RegExp(
            `(${escapeRegex}|${inLetters.reduce((acc, val) => acc + '|' + val)})`,
            `gm${this.inScheme === 'iast' ? 'i' : ''}`
        )
    }
}
