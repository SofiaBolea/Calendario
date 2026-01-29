export interface Task {
id: string;
title: string;
description?: string;
start: string;
end: string;
allDay: boolean;
status: 'todo' | 'in-progress' | 'done';
priority: 'low' | 'medium' | 'high';
color?: string;
}