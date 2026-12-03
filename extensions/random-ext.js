class Random {
  getInfo() {
    return {
      id: 'random',
      name: 'Random Extension',
      blocks: [
        {
          opcode: 'randomthing',
          blockType: Scratch.BlockType.BOOLEAN,
          text: 'random',
          disableMonitor: true
        }
      ]
    };
  }

  randomthing() {
    return (Math.round(Math.random()) === 1);
  }
}

Scratch.extensions.register(new Random());
