package com.sample.relieflink.dto;

import com.sample.relieflink.entity.Role;
import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Size;
import lombok.Data;

@Data
public class RegisterRequest {
    @NotBlank(message = "Name is required")
    private String name;

    @NotBlank(message = "Email is required")
    @Email(message = "Valid email is required")
    private String email;

    @NotBlank(message = "Password is required")
    @Size(min = 6, message = "Password must be at least 6 characters")
    private String password;

    @NotNull(message = "Role is required (PARTNER, COORDINATOR, or VOLUNTEER)")
    private Role role;

    // Partner-only optional fields (required when role = PARTNER)
    private String organizationName;
    private String organizationType;
    private String contactPerson;
    private String serviceArea;
}