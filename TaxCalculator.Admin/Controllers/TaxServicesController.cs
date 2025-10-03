using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using TaxCalculator.Application.TaxServices;
using TaxCalculator.Application.TaxServices.Models;

namespace TaxCalculator.Admin.Controllers;

[Authorize]
public class TaxServicesController : Controller
{
    private readonly ITaxServiceService _taxService;

    public TaxServicesController(ITaxServiceService taxService)
    {
        _taxService = taxService;
    }

    public async Task<IActionResult> Index()
    {
        var services = await _taxService.GetAllAsync();
        return View(services);
    }

    public async Task<IActionResult> Details(int id)
    {
        var service = await _taxService.GetByIdAsync(id);
        if (service == null) return NotFound();
        return View(service);
    }

    [HttpGet]
    public IActionResult Create() => View();

    [HttpPost]
    public async Task<IActionResult> Create(CreateTaxService model)
    {
        if (!ModelState.IsValid) return View(model);
        await _taxService.CreateAsync(model);
        return RedirectToAction(nameof(Index));
    }

    [HttpGet]
    public async Task<IActionResult> Edit(int id)
    {
        var service = await _taxService.GetByIdAsync(id);
        if (service == null) return NotFound();
        return View(service);
    }

    [HttpPost]
    public async Task<IActionResult> Edit(EditTaxService model)
    {
        if (!ModelState.IsValid) return View(model);
        var success = await _taxService.UpdateAsync(model);
        if (!success) return NotFound();
        return RedirectToAction(nameof(Index));
    }

    [HttpGet]
    public async Task<IActionResult> Delete(int id)
    {
        var service = await _taxService.GetByIdAsync(id);
        if (service == null) return NotFound();
        return View(service);
    }

    [HttpPost, ActionName("Delete")]
    public async Task<IActionResult> DeleteConfirmed(int id)
    {
        await _taxService.DeleteAsync(id);
        return RedirectToAction(nameof(Index));
    }
}