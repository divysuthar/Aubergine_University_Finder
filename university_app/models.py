from django.db import models

class University(models.Model):
    name = models.CharField(max_length=255, unique=True)
    country = models.CharField(max_length=100, db_index=True)
    state_province = models.CharField(max_length=100, blank=True, null=True, db_index=True)
    website = models.URLField(blank=True, null=True)
    
    class Meta:
        ordering = ['country', 'state_province', 'name']
        indexes = [
            models.Index(fields=['country', 'state_province']),
        ]
    
    def __str__(self):
        return self.name