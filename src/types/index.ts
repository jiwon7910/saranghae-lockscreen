export type FamilyRole = 'parent' | 'child';

export type ParentNickname = '아빠' | '아버지' | '-' | '엄마' | '어머니';
export type ChildNickname = '딸' | '아들';

export interface UserProfile {
  userId: string;
  role: FamilyRole;
  nickname: ParentNickname | ChildNickname | string;
  inviteCode: string;
  connectedFamily: FamilyMember[];
}

export interface FamilyMember {
  memberId: string;
  role: FamilyRole;
  nickname: string;
  relationNickname: string; // 내가 이 사람을 부르는 호칭
}

export interface Message {
  id: string;
  type: '사랑해' | '미안해' | '고마워';
  fromId: string;
  toId: string;
  timestamp: Date;
  avatarType: string;
}

export interface DailyLimit {
  date: string;
  sentCount: number;
  maxCount: 3;
}
