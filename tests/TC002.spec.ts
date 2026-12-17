import {test} from "@playwright/test"
import { General } from "../lib/General";


test('TC002 - Add Employee', async ({ page }) => {
    let obj = new General(page)
    await obj.openApp()
    await obj.waitStmat();
    await obj.login()
    await obj.waitStmat();
    await obj.addNewEmp()
    await obj.waitStmat();
    await obj.logout()
})
