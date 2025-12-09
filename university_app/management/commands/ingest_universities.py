import json
from django.core.management.base import BaseCommand
from university_app.models import University

class Command(BaseCommand):
    help = 'Ingest university data from JSON file into database'

    def add_arguments(self, parser):
        parser.add_argument('json_file', type=str, help='Path to JSON file')

    def handle(self, *args, **options):
        json_file = options['json_file']
        
        try:
            with open(json_file, 'r', encoding='utf-8') as f:
                data = json.load(f)
            
            universities = data if isinstance(data, list) else data.get('universities', [])
            
            created_count = 0
            updated_count = 0
            
            for uni_data in universities:
                obj, created = University.objects.update_or_create(
                    name=uni_data.get('name'),
                    defaults={
                        'country': uni_data.get('country', ''),
                        'state_province': uni_data.get('state-province', ''),
                        'website': uni_data.get('web_pages', ''),
                        'name' : uni_data.get('name', ''),
                    }
                )
                if created:
                    created_count += 1
                else:
                    updated_count += 1
            
            self.stdout.write(
                self.style.SUCCESS(
                    f'Successfully created {created_count} and updated {updated_count} universities'
                )
            )
        
        except FileNotFoundError:
            self.stdout.write(self.style.ERROR(f'File not found: {json_file}'))
        except json.JSONDecodeError:
            self.stdout.write(self.style.ERROR('Invalid JSON file'))
        except Exception as e:
            self.stdout.write(self.style.ERROR(f'Error: {str(e)}'))