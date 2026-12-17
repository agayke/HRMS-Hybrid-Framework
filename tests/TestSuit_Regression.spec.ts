import { test } from '@playwright/test'
import { General } from '../lib/General';

test.describe('HRMS Test Suite', () => {
    test('TC001 -  Login and Logout', async ({ page }) => {
        let obj = new General(page)
        await test.step('Open Application', async () => {
            await obj.openApp();
        })
        await test.step('Login', async () => {
            await obj.login()
        })
        await test.step('Logout', async () => {
            await obj.logout();
        })
    })

    test('TC002 - Add Employee', async ({ page }) => {
        let obj = new General(page)
        await obj.openApp()
        await obj.waitStmat();
        await obj.login()
        await obj.waitStmat()
        await obj.addNewEmp()
        await obj.waitStmat()
        await obj.logout()
        await obj.waitStmat()
    })
})