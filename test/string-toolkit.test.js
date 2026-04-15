const {toSnakeCase} = require('../src/index.js')

describe('@barry-43-lev/string-toolkit', () => {
    test('snakeCase - Input: "Hello World" -> Output: "hello_world"', () => {
        expect(toSnakeCase('Hello World')).toEqual('hello_world')
    });
});





