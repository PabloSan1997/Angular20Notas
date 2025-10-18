import { Routes } from "@angular/router";
import { Uno } from "./uno/uno";
import { Dos } from "./dos/dos";


export const ejemplosRouters:Routes = [
    {path:'uno', component:Uno},
    {path:'dos', component:Dos},
    {path:'**', redirectTo:'/ejemplo/uno'}
]