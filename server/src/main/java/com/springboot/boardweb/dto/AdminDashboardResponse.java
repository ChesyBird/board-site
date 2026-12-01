package com.springboot.boardweb.dto;

import lombok.AllArgsConstructor;
import lombok.Getter;

import java.util.List;

@AllArgsConstructor
@Getter
public class AdminDashboardResponse {
    private long userCount;                    // 전체 회원 수
    private long postCount;                    // 전체 글 수
    private List<PostResponse> recentPosts;    // 최근 글 5개
    private List<UserResponse> users;          // 회원 목록
}
