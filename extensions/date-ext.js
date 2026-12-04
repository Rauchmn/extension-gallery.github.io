(function(Scratch) {
    'use strict';

  if (!Scratch.extensions.unsandboxed) {
    throw new Error('Date extension must run unsandboxed');
}
    class DateExt {
    getInfo() {
        return {
            id: 'DateExtension',
            name: 'Date',
            docsURI: 'https://github.com/Rauchmn/extensions.rauchmn.github.io/blob/main/docs/date-ext-Docs.md',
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
    })(Scratch);
