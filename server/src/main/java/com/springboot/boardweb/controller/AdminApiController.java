package com.springboot.boardweb.controller;

import com.springboot.boardweb.dto.AdminDashboardResponse;
import com.springboot.boardweb.dto.PostResponse;
import com.springboot.boardweb.dto.UserResponse;
import com.springboot.boardweb.service.AdminService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.security.Principal;

@RequiredArgsConstructor
@RequestMapping("/api/admin")
@RestController
public class AdminApiController {
    private final AdminService adminService;

    // 관리자 홈 — 현황 · 최근 글 · 회원 목록 → GET /api/admin/dashboard
    @GetMapping("/dashboard")
    public ResponseEntity<AdminDashboardResponse> dashboard() {
        AdminDashboardResponse response = new AdminDashboardResponse(
                adminService.countUsers(),
                adminService.countPosts(),
                adminService.findRecentPosts().stream().map(PostResponse::new).toList(),
                adminService.findAllUsers().stream().map(UserResponse::new).toList());
        return ResponseEntity.ok(response);
    }

    // 회원 삭제 (쓴 글도 함께) → DELETE /api/admin/users/3
    @DeleteMapping("/users/{id}")
    public ResponseEntity<Void> deleteUser(@PathVariable long id, Principal principal) {
        adminService.deleteUser(id, principal.getName());   // 자기 자신이면 IllegalArgumentException → 400
        return ResponseEntity.ok().build();
    }
}
