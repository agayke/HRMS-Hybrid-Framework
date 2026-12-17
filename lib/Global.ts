// To provide test data and objets /elements related to whole project
import {Page } from '@playwright/test'
export class Global 
{
    constructor(public page: Page) {

    }

    //******** Test Data */***************/
    public url: string = 'https://sureshitacademy.in/hrms/login.php'
    public username: string = 'sureshit'
    public password: string = 'sureshit'
    public empFirstName: string = 'Ashwini'
    public empLastName : string = 'Gayke'

    //**Objects / Elements *********************/
    public textbox_loginame: string = "//input[@name='txtUserName']"
    public textbox_password: string = "//input[@name='txtPassword']"
    public button_login: string = "//input[@name='Submit']"
    public link_logout: string = "//a[text()='Logout']"
    public frame_empinfo = "iframe[name='rightMenu']";
    public button_add = "//input[@value='Add']";
    public textbox_empfirstname = "//input[@name='txtEmpFirstName']";
    public textbox_emplastname = "//input[@name='txtEmpLastName']";
    public button_save = "//input[@id='btnEdit']";


}