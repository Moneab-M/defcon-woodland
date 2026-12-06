from wagtail.api.v2.views import PagesAPIViewSet
from wagtail.api.v2.router import WagtailAPIRouter
from wagtail.images.api.v2.views import ImagesAPIViewSet
from wagtail.documents.api.v2.views import DocumentsAPIViewSet
from wagtail.api import APIField
from rest_framework.serializers import SlugRelatedField

class GalleryImagesAPIViewSet(ImagesAPIViewSet):
    body_fields = [
        *ImagesAPIViewSet.body_fields,
        APIField("tags", serializer=SlugRelatedField(many=True, read_only=True, slug_field="name")),
    ]

    def get_queryset(self):
        return super().get_queryset().filter(tags__name="gallery").filter(tags__name="allowed").distinct()


api_router = WagtailAPIRouter('wagtailapi')

api_router.register_endpoint('pages', PagesAPIViewSet)
api_router.register_endpoint('images', GalleryImagesAPIViewSet)
api_router.register_endpoint('documents', DocumentsAPIViewSet)

