using System;
using System.Collections.Generic;

namespace Server.Models;

public partial class Payment
{
    public int PaymentId { get; set; }

    public int FamilyId { get; set; }

    public decimal? Amount { get; set; }

    public DateOnly? PaymentDate { get; set; }

    public string? PaymentMethod { get; set; }

    public string? Status { get; set; }

    public string? CreditCardLast4 { get; set; }

    public string? CardHolderName { get; set; }

    public int? ExpirationMonth { get; set; }

    public int? ExpirationYear { get; set; }

    public string? Notes { get; set; }

    public virtual Family PaymentNavigation { get; set; } = null!;
}
