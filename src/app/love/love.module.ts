import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { LoveComponent } from './love.component';
import { FormsModule } from '@angular/forms';
import { IonicModule } from '@ionic/angular';
import { LoveRoutingModule } from './love-routing.module';


@NgModule({
  declarations: [LoveComponent],
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    LoveRoutingModule
  ]
})
export class LoveModule { }
