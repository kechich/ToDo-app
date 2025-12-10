export interface Todo {
  id: string;
  title: string;
  completed: boolean;
  createdAt: Date;
  timeLeft?: number;   
  intervalId?: any; 
  inputMinutes?: number; 
}