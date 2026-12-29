package LoginApp.loginApp.Service;



import LoginApp.loginApp.DTO.LoginRequest;
import LoginApp.loginApp.DTO.LoginResponse;
import LoginApp.loginApp.Entity.User;
import LoginApp.loginApp.Repository.UserRepository;
import org.springframework.stereotype.Service;



@Service
public class AuthService {

    private final UserRepository repository;

    public AuthService(UserRepository repository) {
        this.repository = repository;
    }

    public LoginResponse login(LoginRequest request) {

        User user = repository.findByUsername(
                request.getUsername()
        );

        if (user != null &&
                user.getPassword().equals(request.getPassword())) {

            return new LoginResponse(
                    "Login Successful!", true
            );
        }

        return new LoginResponse(
                "Invalid Username or Password", false
        );
    }
}
