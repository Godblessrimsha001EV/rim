using System.ComponentModel.DataAnnotations;

namespace TaxCalculator.Application.TaxServices.Models;

public class EditTaxService
{
    public int Id { get; set; }

    [Required]
    [StringLength(200)]
    public string Title { get; set; } = string.Empty;

    [Required]
    [Range(0.01, 1000000, ErrorMessage = "Fee must be greater than 0.")]
    public decimal Fee { get; set; }

    [Required]
    [StringLength(1000)]
    public string Description { get; set; } = string.Empty;

    public bool Status { get; set; }
}
