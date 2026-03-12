const {test,expect} = require('@playwright/test')

test('BuiltinLocators',async({page})=>{

    await page.goto('https://www.amazon.com/')
})