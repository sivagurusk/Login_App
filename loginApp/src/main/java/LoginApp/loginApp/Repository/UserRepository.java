package LoginApp.loginApp.Repository;


import LoginApp.loginApp.Entity.User;
import org.springframework.data.jpa.repository.JpaRepository;


public interface UserRepository
        extends JpaRepository<User, Long> {

    User findByUsername(String username);
}
