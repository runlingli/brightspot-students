package com.example;

import java.util.Set;

import com.psddev.dari.db.Singleton;
import com.psddev.graphql.GraphQLApiAccessOption;
import com.psddev.graphql.GraphQLApiAccessOptionImplicit;
import com.psddev.graphql.GraphQLCorsConfiguration;
import com.psddev.graphql.gca.GCAEndpoint;
import com.psddev.graphql.gca.GCASchemaSettings;

public class StudentEndpoint extends GCAEndpoint implements Singleton {

    @Override
    public Set<String> getPaths() {
        return Set.of("/gca");
    }

    @Override
    protected GCASchemaSettings getSchemaSettings() {
        return GCASchemaSettings.newBuilder()
            .readonlyEntryClasses(
                Student.class,
                Course.class,
                Enrollment.class
            )
            .fieldFilter(field -> field.getParentType() != null)
            .includeDebugDirectives()
            .build();
    }

    @Override
    protected GraphQLApiAccessOption getApiAccessOption() {
        return new GraphQLApiAccessOptionImplicit();
    }

    @Override
    protected void updateCorsConfiguration(GraphQLCorsConfiguration corsConfiguration) {
        super.updateCorsConfiguration(corsConfiguration);
        corsConfiguration.addAllowedOrigin("*");
    }
}