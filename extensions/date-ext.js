class DateExt {
    getInfo() {
        return {
            id: 'DateExtension',
            name: 'Date',
            docsuri: ''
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
