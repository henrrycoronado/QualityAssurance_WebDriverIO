describe('Checkboxes en HerokuApp', () => {
    it('Debe marcar el primer checkbox si no está marcado', async () => {
        await browser.url('https://the-internet.herokuapp.com/checkboxes');

        const checkbox1 = await $('//form/input[1]');
        if (!(await checkbox1.isSelected())) {
            await checkbox1.click();
        }

        await expect(checkbox1).toBeSelected();
    });

    it('Debe desmarcar el segundo checkbox si está marcado', async () => {
        await browser.url('https://the-internet.herokuapp.com/checkboxes');

        const checkbox2 = await $('//form/input[2]');
        if (await checkbox2.isSelected()) {
            await checkbox2.click();
        }

        await expect(checkbox2).not.toBeSelected();
    });
});
