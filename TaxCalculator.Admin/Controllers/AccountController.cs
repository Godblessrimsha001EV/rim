using Microsoft.AspNetCore.Mvc;
using TaxCalculator.Admin.Models;

namespace TaxCalculator.Admin.Controllers
{
    public class AccountController : Controller
    {
        [HttpGet]
        public IActionResult Login()
        {
            return View();
        }

        [HttpPost]
        public IActionResult Login(LoginViewModel model)
        {
            if (ModelState.IsValid)
            {
                // yahan tum apna login check karna (hardcode ya database se)
                if (model.UserName == "admin" && model.Password == "123")
                {
                    return RedirectToAction("Index", "Home"); // login success
                }
                ModelState.AddModelError("", "Invalid login attempt");
            }
            return View(model);
        }
    }
}
