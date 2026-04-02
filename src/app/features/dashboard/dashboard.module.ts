import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { SharedModule } from '../../shared/shared.module';
import { DashboardComponent } from './components/dashboard.component';
import { StatsCardComponent } from './components/stats-card/stats-card.component';
import { RecentOrdersComponent } from './components/recent-orders/recent-orders.component';
import { DashboardService } from './services/dashboard.service';

const routes: Routes = [{ path: '', component: DashboardComponent }];

@NgModule({
  declarations: [DashboardComponent, StatsCardComponent, RecentOrdersComponent],
  imports: [SharedModule, RouterModule.forChild(routes)],
  providers: [DashboardService]
})
export class DashboardModule { }
