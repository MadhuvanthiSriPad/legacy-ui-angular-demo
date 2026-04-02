import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { SharedModule } from '../../shared/shared.module';
import { OrderListComponent } from './components/order-list/order-list.component';
import { OrderDetailComponent } from './components/order-detail/order-detail.component';
import { OrderTrackerComponent } from './components/order-tracker/order-tracker.component';
import { OrderService } from './services/order.service';

const routes: Routes = [
  { path: '', component: OrderListComponent },
  { path: ':id', component: OrderDetailComponent }
];

@NgModule({
  declarations: [OrderListComponent, OrderDetailComponent, OrderTrackerComponent],
  imports: [SharedModule, RouterModule.forChild(routes)],
  providers: [OrderService]
})
export class OrdersModule { }
