import { authRegistry, authRouter } from './auth/auth.router';
import { healthCheckRegistry, healthCheckRouter } from './healthCheck/healthCheck.router';
import { usersRegistry, usersRouter } from './users/users.router';
import { projectsRegistry, projectsRouter } from './project/projects.router';
import { boardRegistry, boardRouter } from './board/board.router';

export const Registries = [healthCheckRegistry, authRegistry, usersRegistry, projectsRegistry, boardRegistry];

export const Modules = {
	healthCheckRouter,
	authRouter,
	usersRouter,
	projectsRouter,
    boardRouter,
};
