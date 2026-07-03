import LoginPage from './LoginPage';
import PageObjects from '../pages/PageObjects';

export default class PageObjectManager {

    readonly loginPage: LoginPage;
    readonly pageObjects: PageObjects;

    constructor() {
        this.pageObjects = new PageObjects();
        this.loginPage = new LoginPage();
    }


}