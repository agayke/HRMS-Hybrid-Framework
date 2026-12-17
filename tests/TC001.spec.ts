import {test} from "@playwright/test";
import { General } from "../lib/General";

test('Tc001-Login and Logout', async ({ page }) => {
    let obj = new General(page);

    await obj.openApp()
    await page.waitForTimeout(3000)
    await obj.login()
    await page.waitForTimeout(3000)
    await obj.logout()

})