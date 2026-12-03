class DateExt {
    getInfo() {
        return {
            id: 'DateExtension',
            name: 'Date',
            docsuri: 'https://raw.githubusercontent.com/Rauchmn/extension-gallery.github.io/refs/heads/main/docs/date-ext-Docs.md',
            blocks: [{
                opcode: 'get',
                blockType: Scratch.BlockType.REPORTER,
                text: 'get date'
            }]
        };
    }

    get() {
        //Returns the date of today.    
        return Date();
    }
}

Scratch.extensions.register(new DateExt());
