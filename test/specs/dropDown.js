describe('Dropdown en HerokuApp', () => {
    it('Debe seleccionar la opción 1 en el dropdown', async () => {
        await browser.url('https://the-internet.herokuapp.com/dropdown');

        const dropdown = await $('#dropdown');
        await dropdown.selectByVisibleText('Option 1');

        await expect(await dropdown.getValue()).toBe('1');
    });

    it('Debe seleccionar la opción 2 en el dropdown', async () => {
        await browser.url('https://the-internet.herokuapp.com/dropdown');

        const dropdown = await $('#dropdown');
        await dropdown.selectByVisibleText('Option 2');

        await expect(await dropdown.getValue()).toBe('2');
    });
});
