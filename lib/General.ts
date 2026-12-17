// To provide all reusable functions/methods realted to whole application

import { Global } from "./Global";

export class General extends Global {
    //-- User defined methods 
    public async openApp()
    {
        await this.page.goto(this.url)
        console.log("Application Opened...!!!")
    }

    public async login() {
        await this.page.locator(this.textbox_loginame).fill(this.username)
        await this.page.locator(this.textbox_password).fill(this.password)
        await this.page.locator(this.button_login).click()
        console.log("Login Completed")
    }
    public async logout() {
        await this.page.locator(this.link_logout).click();
        console.log("Logout completed");
    }

    public async addNewEmp() {
        const frame = this.page.frameLocator(this.frame_empinfo)
        await frame.locator(this.button_add).click();
        await frame.locator(this.textbox_empfirstname).fill(this.empFirstName)
        await frame.locator(this.textbox_emplastname).fill(this.empLastName)
        await frame.locator(this.button_save).click()
        console.log("Employee Added...")
    }

    public async waitStmat() {
        await this.page.waitForTimeout(3000)
    }
}