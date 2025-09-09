describe('Inputs en HerokuApp', () => {
    it('Debe permitir ingresar un número en el input', async () => {
        await browser.url('https://the-internet.herokuapp.com/inputs');

        const input = await $('input[type="number"]');
        await input.setValue('123');

        await expect(await input.getValue()).toBe('123');
    });

    it('Debe permitir sobrescribir el valor del input', async () => {
        await browser.url('https://the-internet.herokuapp.com/inputs');

        const input = await $('input[type="number"]');
        await input.setValue('456');
        await input.setValue('789');

        await expect(await input.getValue()).toBe('789');
    });
});
