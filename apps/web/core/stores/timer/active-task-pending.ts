import { atom } from 'jotai';

import { memberTaskIdOf } from '@/core/lib/utils/task.utils';
import { activeTeamDetailLoadingState, activeTeamState } from '../teams/organization-team';
import { activeTaskFetchingState, activeTeamTaskState, teamTasksPagesLoadingState } from '../teams/team-tasks';
import { userState } from '../user/user';

/**
 * Whether the member's active task may still arrive. After a reload it follows the team, the team's detail and the
 * task list, and a Start pressed before then would save the time without the task the member left active.
 */
export const isActiveTaskPendingState = atom<boolean>((get) => {
	if (get(activeTeamTaskState)) {
		return false;
	}
	const activeTeam = get(activeTeamState);
	// The first team response lists the members without their active task: the detail brings it
	if (!activeTeam || get(activeTeamDetailLoadingState)) {
		return true;
	}
	const userId = get(userState)?.id;
	const member = activeTeam.members?.find((teamMember) => teamMember.employee?.userId === userId);
	if (!memberTaskIdOf(member)) {
		return false;
	}
	return get(teamTasksPagesLoadingState) || get(activeTaskFetchingState);
});
