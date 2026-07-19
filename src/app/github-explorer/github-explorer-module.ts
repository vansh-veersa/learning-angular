import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { GithubExplorerRoutingModule } from './github-explorer-routing-module';
import { ReactiveFormsModule } from '@angular/forms';
import { HomeComponent } from './home-component/home-component';
import { GithubApiService } from './github-api-service';
import { RouterModule } from '@angular/router';
import { UserProfileComponent } from './user-profile-component/user-profile-component';
import { RepoDetailComponent } from './repo-detail-component/repo-detail-component';
import { provideHttpClient, withInterceptors } from '@angular/common/http';
import { logger } from './interceptor';
import { CompactNumberPipe } from './compact-number-pipe';

@NgModule({
  declarations: [HomeComponent,UserProfileComponent,RepoDetailComponent,CompactNumberPipe],
  imports: [CommonModule, GithubExplorerRoutingModule, ReactiveFormsModule,RouterModule],
  providers: [GithubApiService,provideHttpClient(withInterceptors([logger]))],
})
export class GithubExplorerModule {}
