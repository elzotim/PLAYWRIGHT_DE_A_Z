import { test as BaseTest } from '@playwright/test';
import { Connection } from '../LesObjet/Connection';
import { MonPanierConfirm } from '../LesObjet/MonPanier';
import { PageAcueille } from '../LesObjet/PageDaccueille';
import CommonUtils from '../utils/common-utils';
import {DashboardPage } from '../LesObjet/DashboardPage'
type MesFixture =
 {
    connection : Connection ;
    monPanier : MonPanierConfirm ;
    PageAccueil : PageAcueille;
    commonUtils: CommonUtils;
    dashboardPage : DashboardPage

}
////////////////connection 
export const test = BaseTest.extend<MesFixture>({
connection : async({page}, use)=>{
const connection = new Connection (page)
await use(connection)
},

monPanier : async({page}, use)=>{
    const monPanier = new MonPanierConfirm (page)
    await use(monPanier)
    },


    PageAccueil : async({page}, use)=>{
    const PageAccueil = new PageAcueille (page)
    await use(PageAccueil)
    }
      ,
    ////cryptons le mot de pass
    commonUtils: async({}, use)=>{
        const commonUtils = new CommonUtils ()
        await use(commonUtils)
        },
    dashboardPage: async({page}, use)=>{
        const dashboardPage= new DashboardPage (page)
        await use(dashboardPage)
        },
  
})